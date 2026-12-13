// это слой между компонентом и редюсером
// написать функции которые будут  иммитировать бэкенд

// нужно получить предыдущее состояние типа (state.past)
// и в случае ошибки бэкенда вовращаться к предвдущему стостоянию
// но это ведь должен делать reducer
// ДЕЙСТВИЕ ROLLBACK в REDUCER
// getBoards  получить все доски

// addcard  добавить карточку в доску и тд
// 1 компонент
// 2 редюсер срабатывает и вызывает действие
// 3 изменения просиходят
// 4 БЭКЕНД решает ошибка или успех
//                    |           |
//                rollback        |
//                            разрешитть изменения

export function fakeRequest() {
  const promsie = new Promise(function (resolve, reject) {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        return reject(new Error("ошибка"));
      }
      console.log("success");
      let status = "success";
      resolve(status);
    }, 800);
  });
  return promsie;
}
