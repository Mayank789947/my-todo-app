export function setStorageData(data) {
   localStorage.setItem("todoData", JSON.stringify(data));
}

export function getStorageData() {
   const retrieveData = localStorage.getItem("todoData");
   return retrieveData ? JSON.parse(retrieveData) : null;
}