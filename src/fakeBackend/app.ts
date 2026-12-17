export function fakeRequest() {
  const promsie = new Promise(function (resolve, reject) {
    setTimeout(() => {
      if (1 === 1) {
        // if (Math.random() < 0.2) {
        return reject(new Error("ошибка"));
      }
      let status = "success";
      resolve(status);
    }, 800);
  });
  return promsie;
}
