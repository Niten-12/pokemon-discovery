export const getCollection = () => {
  return JSON.parse(localStorage.getItem("myCollection")) || [];
};

export const saveCollection = (collection) => {
  localStorage.setItem("myCollection", JSON.stringify(collection));
};
