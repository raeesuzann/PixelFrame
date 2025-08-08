import { useEffect, useRef, useState } from 'react';

import { PiDotsThreeVerticalBold } from 'react-icons/pi';
import { ICategory, TemplateForm } from '../interfaces/types';
import { API_ENDPOINTS } from '../utils/api.endpoint';
import axios from '../utils/axios';
import Card from './Card';

interface CategoryProps {
  category: string;
  setCategory: React.Dispatch<React.SetStateAction<string>>;
  form: TemplateForm | undefined;
  setForm: React.Dispatch<React.SetStateAction<TemplateForm | undefined>>;
}

function Category({ category, setCategory, form, setForm }: CategoryProps) {
  const [categories, setCategories] = useState<ICategory[]>([]);

  const [isListShown, setIsListShown] = useState<boolean>();
  const [names, setNames] = useState<
    {
      name: string;
    }[]
  >([]);

  const totalSearchedNameList = useRef<{ name: string }[]>([]);

  const getCategory = async () => {
    const categoryList = await axios.get(API_ENDPOINTS.categorys);

    setCategories(categoryList.data.Data);
  };

  const getExistingNames = async () => {
    const uniqueNameList = await axios.get(
      API_ENDPOINTS.getExistingUniqueNames
    );

    totalSearchedNameList.current = uniqueNameList.data.Data;
    setNames(uniqueNameList.data.Data);
  };

  useEffect(() => {
    getCategory();
    getExistingNames();
  }, []);

  const filterNames = (word: string) => {
    if (word) {
      setNames(() =>
        totalSearchedNameList.current?.filter((str: { name: string }) =>
          str?.name.toLowerCase().includes(word.toLowerCase())
        )
      );
      setIsListShown(true);
    } else {
      setNames(totalSearchedNameList.current);
      setIsListShown(false);
    }
  };

  return (
    <Card>
      <div
        id="categories"
        style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label htmlFor="category">Choose Category:</label>
          <select
            name="category"
            id="category"
            style={{ display: 'block' }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="" disabled>
              Choose Category
            </option>
            {categories?.map((category) => (
              <option key={category.label} value={category.name}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          <label htmlFor="code">Unique Name:</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <input
              style={{ flexGrow: 1 }}
              id="code"
              type="text"
              value={form?.code}
              onChange={(e) => {
                filterNames(e.target.value);
                setForm((prev) => ({ ...prev, code: e.target.value }));
              }}
            />
            <PiDotsThreeVerticalBold
              color={isListShown ? 'red' : 'black'}
              style={{ cursor: 'pointer', padding: 4 }}
              onClick={() => setIsListShown((prev) => !prev)}
            />
          </div>

          {isListShown && (
            <ul
              style={{
                position: 'absolute',
                top: 25,
                background: 'lightgray',
                width: '85%',
                maxHeight: '300px',
                overflowY: 'scroll',
                overflowX: 'hidden',
              }}
            >
              {names.map((item) => (
                <li
                  style={{
                    width: '100%',
                    listStyle: 'none',
                    padding: '4px',
                    borderBottom: '1px solid white',
                  }}
                  key={item.name}
                  onClick={() => {
                    setForm((prev) => ({ ...prev, code: item.name }));
                    filterNames(item.name);
                    setIsListShown(false);
                  }}
                >
                  {item.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Card>
  );
}

export default Category;
