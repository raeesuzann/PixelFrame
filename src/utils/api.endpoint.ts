// console.log(import.meta.env.MODE);

const getApiEndpoints = () => {
  return {
    controls: '/dynamic-form/controls',
    categorys: '/dynamic-form/category',
    loadTemplate: '/dynamic-form/code',
    dynamicForm: '/dynamic-form',
    updateDynamicForm: '/dynamic-form',
    deleteDynamicForm: '/dynamic-form',
    getExistingUniqueNames: '/NewDynamicFormBuilderAPI/GetCardName',
  };
};

const API_ENDPOINTS = getApiEndpoints();

export { API_ENDPOINTS };
