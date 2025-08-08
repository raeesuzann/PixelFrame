import { Reducer, useReducer, useState } from 'react';
import { renderToString } from 'react-dom/server';
import { toast, ToastContainer } from 'react-toastify';

import 'react-toastify/dist/ReactToastify.css';

import Actions from '../components-grid/Actions';
import Canvas from '../components-grid/Canvas';
import Category from '../components-grid/Category';
import Controls from '../components-grid/Controls';
import Preview from '../components-grid/Preview';
import Toolbox from '../components-grid/Toolbox';
import Tools from '../components-grid/Tools';

import {
  Dimensions,
  IBackgroundImage,
  LoadedTemplate,
  Settings,
  Template,
  TemplateForm,
} from '../interfaces/types';

import { TemplateAction, templateReducer } from '../reducers/templateReducer';

import Card from '../components-grid/Card';
import {
  initialDimension,
  initialSettings,
  initialState,
  PAPER_SIZES,
} from '../interfaces/schemas';
import { API_ENDPOINTS } from '../utils/api.endpoint';
import axios from '../utils/axios';
import { getMMtoCm, getMMtoPx } from '../utils/size-converter';

function Editor() {
  // Dimensions in cm and inch
  const [dimension, setDimension] = useState<Dimensions>({
    ...initialDimension,
  });
  const [templates, dispatch] = useReducer<Reducer<Template[], TemplateAction>>(
    templateReducer,
    [...initialState]
  );
  const [selectedField, setSelectedField] = useState<number | string>();
  const [category, setCategory] = useState<string>('');
  const [form, setForm] = useState<TemplateForm>();

  const [controlIds, setControlIds] = useState<number[]>([]);

  const [backgroundImage, setBackgroundImage] = useState<IBackgroundImage>({
    name: '',
    image: '',
    opacity: 1,
    isActive: true,
  });
  const [preview, setPreview] = useState<boolean>(false);

  const [settings, setSettings] = useState<Settings>({
    ...initialSettings,
  });

  const convertToHtml = () => {
    const html = renderToString(
      <Canvas
        isPrint
        canvasHeight={getMMtoCm(
          dimension?.canvasHeight ?? PAPER_SIZES.a4.height
        )}
        canvasWidth={getMMtoCm(dimension?.canvasWidth ?? PAPER_SIZES.a4.width)}
        cellHeight={getMMtoCm(dimension?.cellHeight ?? 10)}
        cellWidth={getMMtoCm(dimension?.cellWidth ?? 10)}
        templates={templates}
        dispatch={dispatch}
        setSelectedField={setSelectedField}
      />
    );

    return html;
  };

  const handleSave = async () => {
    const htmlString = convertToHtml();

    if (form?.code && category && htmlString && templates) {
      const template = await axios.post(API_ENDPOINTS.dynamicForm, {
        data: htmlString,
        metaData: templates,
        code: form.code,
        category,
        controlIds,
        dimension,
        backgroundImage: backgroundImage.isActive ? backgroundImage : '',
      });

      const message = template.data?.Message;

      if (message) {
        toast.success(message);
        resetEditor();
      } else if (template.data?.Data) {
        toast.success('Template saved successfully');
      }
    } else {
      toast.info('All required fields are not provided');
    }
  };

  const handleLoad = async () => {
    if (form?.code) {
      try {
        const templateData = await axios.get(API_ENDPOINTS.loadTemplate, {
          params: { code: form.code },
        });

        if (!templateData.data?.Success) {
          toast.error(templateData.data?.Message);
          return;
        }

        if (templateData.data?.Data) {
          const loadedTemplate: LoadedTemplate = templateData.data.Data;

          dispatch({ type: 'load', payload: loadedTemplate.metaData });

          setForm({ id: loadedTemplate.id, code: loadedTemplate.code });
          setCategory(loadedTemplate.category);
          setControlIds(loadedTemplate.controlIds);
          setDimension(loadedTemplate.dimension);
          loadedTemplate.backgroundImage?.image &&
            setBackgroundImage({
              name: loadedTemplate.backgroundImage.name,
              image: loadedTemplate.backgroundImage.image,
              opacity: loadedTemplate.backgroundImage.opacity,
              isActive: loadedTemplate.backgroundImage.isActive,
            });

          toast.success(`Template with name ${form.code} Loaded successfully.`);
        }
      } catch (error) {
        console.log(error);
        toast.error(`Cannot find any template with code ${form.code}!!!`);
      }
    } else {
      toast.info('Enter your design unique template code');
    }
  };

  const handleUpdate = async () => {
    const htmlString = convertToHtml();

    if (form?.code && category && htmlString && templates) {
      try {
        const template = await axios.post(API_ENDPOINTS.updateDynamicForm, {
          data: htmlString,
          metaData: templates,
          // id: form?.id,
          code: form.code,
          category,
          controlIds,
          dimension,
          backgroundImage: backgroundImage.isActive ? backgroundImage : '',
        });

        const message = template.data?.Message;

        if (message) {
          toast.success(message ?? 'Template updated successfully');
          resetEditor();
        }
      } catch (error) {
        toast.error(`Cannot update template with code ${form.code}`);
      }
    } else {
      console.log(
        { form, category, htmlString, templates },
        'formCode: ',
        form?.code
      );
      toast.error('All required fields are not provided');
    }
  };

  const handleDelete = async () => {
    if (form?.code) {
      await axios.post(`${API_ENDPOINTS.deleteDynamicForm}`, {
        code: form.code,
      });

      toast.success(`Template with name ${form.id} Deleted successfully.`);
      resetEditor();
    } else {
      toast.error('Enter your design unique template code');
    }
  };

  const handlePreview = () => setPreview(true);

  const resetEditor = () => {
    console.log('reset');

    dispatch({ type: 'load', payload: initialState });
    // setCategory("");
    setControlIds([]);
    setForm({ id: undefined, code: '' });
    setBackgroundImage({
      name: '',
      image: '',
      opacity: 1,
      isActive: true,
    });
  };

  return (
    <>
      <Card style={{ margin: '0 0.5rem' }}>
        <Actions
          handlePreview={handlePreview}
          handleSave={handleSave}
          handleLoad={handleLoad}
          handleUpdate={handleUpdate}
          handleDelete={handleDelete}
        />
      </Card>

      <Card style={{ margin: '0.5rem' }}>
        <Tools
          dimension={dimension}
          setDimension={setDimension}
          backgroundImage={backgroundImage}
          setBackgroundImage={setBackgroundImage}
        />

        <Toolbox
          templates={templates}
          dispatch={dispatch}
          selectedField={selectedField}
          settings={settings}
          setSettings={setSettings}
        />
      </Card>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0rem 0.5rem 0.5rem',
          gap: 12,
        }}
      >
        <Card style={{ flexGrow: 1, maxHeight: '631px', overflow: 'auto' }}>
          <Canvas
            canvasHeight={getMMtoPx(
              dimension?.canvasHeight ?? PAPER_SIZES.a4.height
            )}
            canvasWidth={getMMtoPx(
              dimension?.canvasWidth ?? PAPER_SIZES.a4.width
            )}
            cellHeight={getMMtoPx(dimension?.cellHeight ?? 10)}
            cellWidth={getMMtoPx(dimension?.cellWidth ?? 10)}
            templates={templates}
            dispatch={dispatch}
            selectedField={selectedField}
            setSelectedField={setSelectedField}
            backgroundImage={backgroundImage}
            settings={settings}
          />
        </Card>

        <Card
          style={{
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
            gap: 20,
            flexShrink: 0,
          }}
        >
          <Category
            category={category}
            setCategory={setCategory}
            form={form}
            setForm={setForm}
          />
          <Controls
            category={category}
            dispatch={dispatch}
            setControlIds={setControlIds}
          />
        </Card>
      </div>

      {preview && (
        <Preview template={convertToHtml()} setPreview={setPreview} />
      )}

      <ToastContainer />
    </>
  );
}

export default Editor;
