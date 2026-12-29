// Адрес сервера

const SERVER_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000"
    : "https://crm-backend-huxo.onrender.com";

// Идентификаторы задержки

let timeoutID = null;

// Флаг ответа сервера

let serverResponse = "success";

// Флаг модального окна

let modalAction = "adding";

// Флаг и направление сортировки по умолчанию

let flag = "id";
let dir = true;

// Модифицируемый объект клиента

let modifyClient = {};

// Функция отправки данных на сервер

async function serverAddClient(obj) {
  try {
    let response = await fetch(SERVER_URL + "/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj),
    });

    let data = await response.json();

    if (response.ok) {
      serverResponse = "success";
    } else {
      serverResponse = "failed";
      showInputErrorMessages($modalInps, data.errors);
      showContactsErrorMessage(data.errors);
    }
  } catch (error) {
    addContactsError("Что-то пошло не так...");
  }
}

// Функции получения данных с сервера

async function serverGetClients() {
  let response = await fetch(SERVER_URL + "/api/clients", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  let data = await response.json();

  return data;
}

async function serverGetClient(id) {
  let response = await fetch(SERVER_URL + "/api/clients/" + id, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  let data = await response.json();

  return data;
}

// Функция удаления данных с сервера

async function serverDeleteClient(id) {
  let response = await fetch(SERVER_URL + "/api/clients/" + id, {
    method: "DELETE",
  });

  let data = await response.json();

  return data;
}

// Функция изменения данных на сервере

async function serverChangeClient(id, obj) {
  try {
    let response = await fetch(SERVER_URL + "/api/clients/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj),
    });

    let data = await response.json();

    if (response.ok) {
      serverResponse = "success";
    } else {
      serverResponse = "failed";
      showInputErrorMessages($modalInps, data.errors);
      showContactsErrorMessage(data.errors);
    }
  } catch {
    addContactsError("Что-то пошло не так...");
  }
}

// Получение базы данных при наличии информации на сервере

let serverData = await serverGetClients();

let listData = [];

if (serverData != null) {
  listData = serverData;
}

// Создание элементов

const $tBody = document.getElementById("clients-tbody");

const $filterInp = document.getElementById("header-inp");

const $tTitleSorts = document.querySelectorAll(".clients__th-title_sort");

const $clientAddBtn = document.getElementById("clients-btn");

const $modal = document.querySelector(".modal");
const $modalContainer = document.querySelector(".modal__container");

const $modalAddTitle = document.querySelector(".modal__add-title");
const $modalModifyTitle = document.querySelector(".modal__modify-title");
const $modalDeleteTitle = document.querySelector(".modal__delete-title");

const $modalDeleteDescr = document.querySelector(".modal__delete-descr");

const $addForm = document.getElementById("add-form");
const $modalInps = document.querySelectorAll(".modal__inp");
const $surnameInp = document.querySelector(".modal__surname-inp");
const $nameInp = document.querySelector(".modal__name-inp");
const $lastnameInp = document.querySelector(".modal__lastname-inp");

const $modalContactsWrap = document.querySelector(".modal__contacts-wrap");
const $modalContactsList = document.querySelector(".modal__contacts-list");
const $modalContactsBtn = document.querySelector(".modal__contacts-btn");

const $modalInvalidWrap = document.querySelector(".modal__invalid-wrap");

const $modalSaveBtn = document.querySelector(".modal__save-btn");
const $modalDeleteBtn = document.querySelector(".modal__delete-btn");
const $modalDeleteClientBtn = document.querySelector(
  ".modal__delete-client-btn",
);
const $modalCancelBtn = document.getElementById("cancel-btn");
const $modalCloseBtn = document.getElementById("close-btn");

// Функция форматирования даты и времени

function formatDate(date) {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();
  let hours = date.getHours();
  let minutes = date.getMinutes();

  function digitAdd(item) {
    item = item < 10 ? "0" + item : item;

    return item;
  }

  year = year.toString();
  month = digitAdd(month);
  day = digitAdd(day);
  hours = digitAdd(hours);
  minutes = digitAdd(minutes);

  return {
    year,
    month,
    day,
    hours,
    minutes,
  };
}

// Функция очистки поля ввода

function clearInps() {
  for (let input of $modalInps) {
    input.value = "";
  }
}

// Функция изменения стиля списка контактов

function changeContactsListStyle() {
  if (document.querySelector(".modal__contacts-item") != null) {
    $modalContactsWrap.classList.add("modal__contacts-wrap--add-contacts");
  } else {
    $modalContactsWrap.classList.remove("modal__contacts-wrap--add-contacts");
  }
}

// Функция удаления пустых контактов

function removeContacts() {
  let contacts = document.querySelectorAll(".modal__contacts-item");

  for (let contact of contacts) {
    contact.remove();
  }
}

// Функция отрисовки поля ввода контакта

function createContactInp(type, value) {
  const $modalContactsItem = document.createElement("li");
  const $modalContactsSelect = document.createElement("select");
  const $modalContactsInp = document.createElement("input");
  const $modalContactsDeleteButton = document.createElement("button");
  const $selectOptionPhone = document.createElement("option");
  const $selectOptionAddPhone = document.createElement("option");
  const $selectOptionMail = document.createElement("option");
  const $selectOptionVk = document.createElement("option");
  const $selectOptionFb = document.createElement("option");
  const $selectOptionDefault = document.createElement("option");

  const $phoneMask = new Inputmask("+7 (999) 999-99-99");
  const $emailMask = new Inputmask("*{3,20}@*{3,20}.ru");
  const $vkMask = new Inputmask("*{3,20}");
  const $fbMask = new Inputmask("@*{3,20}");
  const $defaultMask = new Inputmask("*{3,20}: *{3,20}");

  $selectOptionPhone.value = "phone";
  $selectOptionAddPhone.value = "add-phone";
  $selectOptionMail.value = "email";
  $selectOptionVk.value = "vk";
  $selectOptionFb.value = "fb";
  $selectOptionDefault.value = "default";

  $selectOptionPhone.textContent = "Телефон";
  $selectOptionAddPhone.textContent = "Доп. телефон";
  $selectOptionMail.textContent = "Email";
  $selectOptionVk.textContent = "VK";
  $selectOptionFb.textContent = "Facebook";
  $selectOptionDefault.textContent = "Другое";

  $modalContactsInp.placeholder = "Введите данные контакта";

  $modalContactsItem.classList.add("modal__contacts-item", "flex");
  $modalContactsSelect.classList.add("modal__contacts-select");
  $modalContactsInp.classList.add("modal__contacts-inp");
  $modalContactsDeleteButton.classList.add(
    "modal__contacts-del-btn",
    "btn-reset",
  );
  $modalContactsDeleteButton.setAttribute(
    "data-tippy-content",
    "Удалить контакт",
  );

  $modalContactsSelect.append($selectOptionPhone);
  $modalContactsSelect.append($selectOptionAddPhone);
  $modalContactsSelect.append($selectOptionMail);
  $modalContactsSelect.append($selectOptionVk);
  $modalContactsSelect.append($selectOptionFb);
  $modalContactsSelect.append($selectOptionDefault);
  $modalContactsItem.append($modalContactsSelect);
  $modalContactsItem.append($modalContactsInp);
  $modalContactsItem.append($modalContactsDeleteButton);
  $modalContactsList.append($modalContactsItem);

  const $selectOptions = $modalContactsSelect.getElementsByTagName("option");
  const $selectOptionsValues = [];

  for (let option of $selectOptions) {
    $selectOptionsValues.push(option.value);
  }

  let index = $selectOptionsValues.indexOf(type);

  $modalContactsSelect.options[index].selected = true;

  $modalContactsInp.value = value;

  // События кнопки удаления контакта

  $modalContactsDeleteButton.addEventListener("click", (event) => {
    event.preventDefault();

    $modalContactsItem.classList.add("none");

    let items = document.querySelectorAll(".modal__contacts-item");
    let sum = 0;

    for (let item of items) {
      if (item.classList.contains("none")) {
        sum++;
      }
    }

    if (items.length === sum) {
      $modalContactsWrap.classList.remove("modal__contacts-wrap--add-contacts");
    }

    checkContactsNumber();
  });

  // Маскирование поля ввода контакта в зависимости от его типа

  $phoneMask.mask($modalContactsInp);

  $modalContactsSelect.addEventListener("change", () => {
    let selectedOption = $modalContactsSelect.querySelector("option[selected]");

    switch (selectedOption.value) {
      case "phone":
        $phoneMask.mask($modalContactsInp);
        break;
      case "add-phone":
        $phoneMask.mask($modalContactsInp);
        break;
      case "email":
        $emailMask.mask($modalContactsInp);
        break;
      case "vk":
        $vkMask.mask($modalContactsInp);
        break;
      case "fb":
        $fbMask.mask($modalContactsInp);
        break;
      default:
        $defaultMask.mask($modalContactsInp);
        break;
    }
  });
}

// Функция проверки количества контактов для отображения кнопки их добавления

function checkContactsNumber() {
  let items = document.querySelectorAll(".modal__contacts-item");
  let notDeletedItems = deleteNonActiveContacts(items);

  if (notDeletedItems.length === 0) {
    $modalContactsList.style.marginBottom = "0";
    $modalContactsBtn.classList.remove("none");
  } else if (notDeletedItems.length > 0 && notDeletedItems.length < 10) {
    $modalContactsList.style.marginBottom = "25px";
    $modalContactsBtn.classList.remove("none");
  } else {
    $modalContactsList.style.marginBottom = "0";
    $modalContactsBtn.classList.add("none");
  }
}

// Функция удаления неактивных контактов

function deleteNonActiveContacts(arr) {
  let res = [];

  for (let el of arr) {
    if (!el.classList.contains("none")) {
      res.push(el);
    }
  }

  return res;
}

// Функция получения данных одного контакта

function getContact(item) {
  let select = item.querySelector(".modal__contacts-select");
  let input = item.querySelector(".modal__contacts-inp");
  let contactKey = select.value;
  let contactValue = input.value;

  return {
    contactKey,
    contactValue,
  };
}

// Функция добавления записи из формы в базу данных

async function addClientToDataBase() {
  let items = document.querySelectorAll(".modal__contacts-item");
  let notDeletedItems = deleteNonActiveContacts(items);
  let contactsArr = [];

  for (let item of notDeletedItems) {
    let contact = {
      type: getContact(item).contactKey,
      value: getContact(item).contactValue,
    };

    contactsArr.push(contact);
  }

  let newClientObj = {
    surname: $surnameInp.value.trim(),
    name: $nameInp.value.trim(),
    lastName: $lastnameInp.value.trim(),
    contacts: contactsArr,
  };

  await serverAddClient(newClientObj);
}

// Функция изменения записи из формы в базе данных

async function modifyClientInDataBase() {
  let modClientObj = modifyClient;
  let items = document.querySelectorAll(".modal__contacts-item");
  let notDeletedItems = deleteNonActiveContacts(items);
  let contactsArr = [];

  for (let item of notDeletedItems) {
    let contact = {
      type: getContact(item).contactKey,
      value: getContact(item).contactValue,
    };

    contactsArr.push(contact);
  }

  modClientObj.surname = $surnameInp.value.trim();
  modClientObj.name = $nameInp.value.trim();
  modClientObj.lastName = $lastnameInp.value.trim();
  modClientObj.contacts = contactsArr;

  await serverChangeClient(modClientObj.id, modClientObj);
}

// Функция удаления записи из формы в базе данных

async function deleteClientInDataBase() {
  let modClientObj = modifyClient;

  await serverDeleteClient(modClientObj.id);
}

// Функция добавления данных в форму изменения записи

async function addClientToModifyForm(id) {
  let client = await serverGetClient(id);
  let clientId = document.createElement("span");

  $modalModifyTitle.classList.add("inline");
  $addForm.style.marginTop = "32px";
  clientId.classList.add("modal__id");

  modifyClient = client;

  let contactsArr = client.contacts;

  clientId.textContent = `ID: ${client.id}`;
  $surnameInp.value = client.surname;
  $nameInp.value = client.name;
  $lastnameInp.value = client.lastName;

  for (let contact of contactsArr) {
    createContactInp(contact.type, contact.value);
  }

  $modalModifyTitle.after(clientId);
}

// Функция добавления данных в форму удаления записи

async function addClientToDeleteForm(id) {
  let client = await serverGetClient(id);

  modifyClient = client;
}

// Функция преобразования модального окна для добавления записи

function modalForAdding() {
  modalAction = "adding";

  $modalAddTitle.classList.remove("none");
  $modalModifyTitle.classList.add("none");
  $modalDeleteTitle.classList.add("none");

  $modalDeleteDescr.classList.add("none");

  $modalSaveBtn.classList.add("block");
  $modalSaveBtn.classList.remove("none");

  $modalDeleteBtn.classList.add("none");
  $modalDeleteBtn.classList.remove("block");

  $modalDeleteClientBtn.classList.add("none");
  $modalDeleteClientBtn.classList.remove("block");

  $modalCancelBtn.classList.add("block");
  $modalCancelBtn.classList.remove("none");

  $addForm.classList.remove("none");

  changeContactsListStyle();
}

// Функция преобразования модального окна для изменения записи

function modalForModify() {
  modalAction = "modify";

  $modalAddTitle.classList.add("none");
  $modalModifyTitle.classList.remove("none");
  $modalDeleteTitle.classList.add("none");

  $modalDeleteDescr.classList.add("none");

  $modalSaveBtn.classList.add("block");
  $modalSaveBtn.classList.remove("none");

  $modalDeleteBtn.classList.add("none");
  $modalDeleteBtn.classList.remove("block");

  $modalDeleteClientBtn.classList.add("block");
  $modalDeleteClientBtn.classList.remove("none");

  $modalCancelBtn.classList.add("none");
  $modalCancelBtn.classList.remove("block");

  $addForm.classList.remove("none");

  changeContactsListStyle();
}

// Функция преобразования модального окна для удаления записи

function modalForDelete() {
  modalAction = "delete";

  $modalAddTitle.classList.add("none");
  $modalModifyTitle.classList.add("none");
  $modalDeleteTitle.classList.remove("none");

  $modalDeleteDescr.classList.remove("none");

  $modalSaveBtn.classList.add("none");
  $modalSaveBtn.classList.remove("block");

  $modalDeleteBtn.classList.add("block");
  $modalDeleteBtn.classList.remove("none");

  $modalDeleteClientBtn.classList.add("none");
  $modalDeleteClientBtn.classList.remove("block");

  $modalCancelBtn.classList.add("block");
  $modalCancelBtn.classList.remove("none");

  $addForm.classList.add("none");
}

// Функция открытия модального окна

function modalOpen() {
  $modal.classList.add("is-open");
  $modalContainer.classList.add("drop-down");
}

// Функция закрытия модального окна

function modalClose() {
  let clientId = document.querySelector(".modal__id");

  buttonUnlocking($clientAddBtn);
  $modalContainer.classList.remove("drop-down");
  $modal.classList.remove("is-open");

  if (clientId) {
    clientId.remove();
  }

  for (let input of $modalInps) {
    cleanErrorMessage($modalInvalidWrap, input);
  }

  cleanContactsError();
}

// Функция отрисовки одной записи

function createClientTr(client) {
  const $clientTr = document.createElement("tr");
  const $clientID = document.createElement("td");
  const $clientFIO = document.createElement("td");
  const $clientCreate = document.createElement("td");
  const $clientChange = document.createElement("td");
  const $clientContacts = document.createElement("td");
  const $clientActions = document.createElement("td");
  const $clientCreateDate = document.createElement("span");
  const $clientCreateTime = document.createElement("span");
  const $clientChangeDate = document.createElement("span");
  const $clientChangeTime = document.createElement("span");
  const $clientContactsWrap = document.createElement("div");
  const $clientChangeBtn = document.createElement("button");
  const $clientDeleteBtn = document.createElement("button");

  // Событие кнопки изменения записи

  $clientChangeBtn.addEventListener("click", () => {
    changeBtnLoading();
    dalayChangeBtnAction();
    dalayStopChangeBtnLoading();
  });

  // Функция действия при нажатии кнопки изменения записи

  async function changeBtnAction() {
    buttonLocking($clientAddBtn);
    removeContacts();
    await addClientToModifyForm(client.id);
    customSelects();
    modalForModify();
    modalOpen();
    tooltipDelContactButtons();
    checkContactsNumber();
  }

  // Функция задержки отклика кнопки изменения записи

  function dalayChangeBtnAction() {
    timeoutID = setTimeout(changeBtnAction, 1000);
  }

  // Функция визуализации процесса отклика кнопки изменения записи

  function changeBtnLoading() {
    let clientChangeIcon = document.createElement("img");
    clientChangeIcon.classList.add("clients__btn-icon--onload");
    $clientChangeBtn.classList.add("clients__change-btn--onload");
    clientChangeIcon.src = "img/change-btn-load.svg";
    $clientChangeBtn.append(clientChangeIcon);
  }

  // Функция окончания визуализации процесса отклика кнопки изменения записи

  function stopChangeBtnLoading() {
    let icon = $clientChangeBtn.querySelector(".clients__btn-icon--onload");
    icon.remove();
    $clientChangeBtn.classList.remove("clients__change-btn--onload");
  }

  // Функция задержки окончания визуализации процесса отклика кнопки изменения записи

  function dalayStopChangeBtnLoading() {
    timeoutID = setTimeout(stopChangeBtnLoading, 1000);
  }

  // Событие кнопки удаления записи

  $clientDeleteBtn.addEventListener("click", () => {
    deleteBtnLoading();
    dalayDeleteBtnAction();
    dalayStopDeleteBtnLoading();
  });

  // Функция действия при нажатии кнопки удаления записи

  async function deleteBtnAction() {
    buttonLocking($clientAddBtn);
    await addClientToDeleteForm(client.id);
    modalForDelete();
    modalOpen();
  }

  // Функция задержки отклика кнопки удаления записи

  function dalayDeleteBtnAction() {
    timeoutID = setTimeout(deleteBtnAction, 1000);
  }

  // Функция визуализации процесса отклика кнопки удаления записи

  function deleteBtnLoading() {
    let clientDeleteIcon = document.createElement("img");
    clientDeleteIcon.classList.add("clients__btn-icon--onload");
    $clientDeleteBtn.classList.add("clients__delete-btn--onload");
    clientDeleteIcon.src = "img/delete-btn-load.svg";
    $clientDeleteBtn.append(clientDeleteIcon);
  }

  // Функция окончания визуализации процесса отклика кнопки удаления записи

  function stopDeleteBtnLoading() {
    let icon = $clientDeleteBtn.querySelector(".clients__btn-icon--onload");
    icon.remove();
    $clientDeleteBtn.classList.remove("clients__delete-btn--onload");
  }

  // Функция задержки окончания визуализации процесса отклика кнопки удаления записи

  function dalayStopDeleteBtnLoading() {
    timeoutID = setTimeout(stopDeleteBtnLoading, 1000);
  }

  // Подготовка

  let creation = new Date(client.createdAt);
  let change = new Date(client.updatedAt);
  let contactsArr = client.contacts;
  let contactsList = [];

  client.fio = client.surname + " " + client.name + " " + client.lastName;
  client.createDate = `${formatDate(creation).day}.${formatDate(creation).month}.${formatDate(creation).year}`;
  client.createTime = `${formatDate(creation).hours}:${formatDate(creation).minutes}`;
  client.changeDate = `${formatDate(change).day}.${formatDate(change).month}.${formatDate(change).year}`;
  client.changeTime = `${formatDate(change).hours}:${formatDate(change).minutes}`;

  // Функция добавления контакта в запись

  function addClientContact(contact) {
    const $clientContactsBtn = document.createElement("button");
    const $clientContactsImg = document.createElement("img");

    $clientContactsBtn.classList.add("clients__contacts-btn", "btn-reset");
    $clientContactsImg.classList.add("clients__contacts-img");

    switch (contact.type) {
      case "phone":
        $clientContactsImg.src = "img/contact-phone.svg";
        $clientContactsImg.alt = "Телефон";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `Phone: ${contact.value}`,
        );
        break;
      case "add-phone":
        $clientContactsImg.src = "img/contact-phone.svg";
        $clientContactsImg.alt = "Доп. телефон";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `Additional Phone: ${contact.value}`,
        );
        break;
      case "email":
        $clientContactsImg.src = "img/contact-mail.svg";
        $clientContactsImg.alt = "Email";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `E-mail: ${contact.value}`,
        );
        break;
      case "vk":
        $clientContactsImg.src = "img/contact-vk.svg";
        $clientContactsImg.alt = "VK";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `VK: ${contact.value}`,
        );
        break;
      case "fb":
        $clientContactsImg.src = "img/contact-fb.svg";
        $clientContactsImg.alt = "Facebook";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `Facebook: ${contact.value}`,
        );
        break;
      default:
        $clientContactsImg.src = "img/contact-default.svg";
        $clientContactsImg.alt = "Другой контакт";
        $clientContactsBtn.setAttribute(
          "data-tippy-content",
          `${contact.value}`,
        );
        break;
    }

    $clientContactsBtn.append($clientContactsImg);
    $clientContactsWrap.append($clientContactsBtn);
  }

  // Функция сворачивания списка контактов

  function collapseContactsList(list) {
    for (let i = 4; i <= list.length - 1; i++) {
      list[i].classList.add("none");
    }
  }

  // Функция создания счетчика свернутых контактов

  function createCounterHiddenContacts(list) {
    let clientContactsCounterBtn = document.createElement("button");

    clientContactsCounterBtn.classList.add("clients__counter-btn", "btn-reset");

    clientContactsCounterBtn.textContent = `+${list.length - 4}`;

    clientContactsCounterBtn.addEventListener("click", () => {
      expandContactsList(list);
      clientContactsCounterBtn.classList.add("none");
      $clientContactsWrap.classList.add("is-expand");
    });

    $clientContactsWrap.append(clientContactsCounterBtn);

    // Событие сворачивания списка контактов при клике за его пределами

    document.addEventListener("click", (e) => {
      if (
        !e.target.classList.contains("is-expand") &&
        !e.target.closest(".is-expand")
      ) {
        collapseContactsList(contactsList);
        $clientContactsWrap.classList.remove("is-expand");
        clientContactsCounterBtn.classList.remove("none");
      }
    });
  }

  // Функция разворачивания списка контактов

  function expandContactsList(list) {
    for (let i = 4; i <= list.length - 1; i++) {
      list[i].classList.remove("none");
    }
  }

  // Отрисовка

  $clientID.textContent = client.id;
  $clientFIO.textContent = client.fio;
  $clientCreateDate.textContent = client.createDate;
  $clientCreateTime.textContent = client.createTime;
  $clientChangeDate.textContent = client.changeDate;
  $clientChangeTime.textContent = client.changeTime;
  $clientChangeBtn.textContent = "Изменить";
  $clientDeleteBtn.textContent = "Удалить";

  $clientTr.classList.add("clients__tr");
  $clientID.classList.add("clients__td_id");
  $clientFIO.classList.add("clients__td_fio");
  $clientCreate.classList.add("clients__td_create-time-and-date");
  $clientCreateDate.classList.add("clients__create-date");
  $clientCreateTime.classList.add("clients__create-time");
  $clientChange.classList.add("clients__td_change-time-and-date");
  $clientChangeDate.classList.add("clients__change-date");
  $clientChangeTime.classList.add("clients__change-time");
  $clientContacts.classList.add("clients__td_contacts");
  $clientContactsWrap.classList.add(
    "clients__contacts-wrap",
    "list-reset",
    "flex",
  );
  $clientActions.classList.add("clients__td_actions");
  $clientChangeBtn.classList.add("clients__change-btn", "btn-reset");
  $clientDeleteBtn.classList.add("clients__delete-btn", "btn-reset");

  for (let contact of contactsArr) {
    addClientContact(contact);
  }

  contactsList = $clientContactsWrap.querySelectorAll(".clients__contacts-btn");

  if (contactsList.length > 5) {
    collapseContactsList(contactsList);
    createCounterHiddenContacts(contactsList);
  }

  $clientCreate.append($clientCreateDate);
  $clientCreate.append($clientCreateTime);
  $clientChange.append($clientChangeDate);
  $clientChange.append($clientChangeTime);
  $clientContacts.append($clientContactsWrap);
  $clientActions.append($clientChangeBtn);
  $clientActions.append($clientDeleteBtn);
  $clientTr.append($clientID);
  $clientTr.append($clientFIO);
  $clientTr.append($clientCreate);
  $clientTr.append($clientChange);
  $clientTr.append($clientContacts);
  $clientTr.append($clientActions);
  $tBody.append($clientTr);
}

// Функция отрисовки таблицы

function createClientsTable(list) {
  $tBody.innerHTML = "";

  let copyList = [...list];

  for (let item of copyList) {
    createClientTr(item);
  }
}

// Функция индикатора загрузки отрисовки таблицы

function indicateLoadingTable() {
  const $tableLoadIndicator = document.createElement("div");

  $tableLoadIndicator.classList.add("clients__load-indicator");

  $tBody.append($tableLoadIndicator);
}

// Функция инициализации таблицы

function tableInit(list) {
  createClientsTable(list);

  tooltipContactButtons();
}

// Индикация загрузки таблицы

indicateLoadingTable();

// Функция задержки отрисовки таблицы

function dalayCreateClientsTable() {
  timeoutID = setTimeout(tableInit, 1000, listData);
}

// Первая отрисовка таблицы

sorting(listData, dir, flag);

dir = !dir;

dalayCreateClientsTable();

// События отправки формы добавления или изменения записи

$addForm.addEventListener("submit", (event) => {
  event.preventDefault();

  addFormLoading();
  dalayAddFormAction();
  dalayStopAddFormLoading();
});

// Функция действия при отправке формы добавления или изменения записи

async function addFormAction() {
  if (modalAction == "adding") {
    await addClientToDataBase();
  } else if (modalAction == "modify") {
    await modifyClientInDataBase();
  }

  if (serverResponse == "success") {
    let filterList = await serverGetClients();

    for (let filterClient of filterList) {
      filterClient.fio =
        filterClient.surname +
        " " +
        filterClient.name +
        " " +
        filterClient.lastName;
    }

    createClientsTable(filterSummary(filterList));
    tooltipContactButtons();
    modalClose();
  }
}

// Функция задержки отправки формы добавления или изменения записи

function dalayAddFormAction() {
  timeoutID = setTimeout(addFormAction, 1000);
}

// Функция визуализации процесса отправки формы добавления или изменения записи

function addFormLoading() {
  let addFormIcon = document.createElement("img");
  addFormIcon.classList.add("modal__btn-icon--onload");
  $modalSaveBtn.setAttribute("disabled", "");
  $modalSaveBtn.classList.add("modal__btn--onload");
  addFormIcon.src = "img/modal-btn-load.svg";
  $modalSaveBtn.append(addFormIcon);
}

// Функция окончания визуализации процесса отправки формы добавления или изменения записи

function stopAddFormLoading() {
  let icon = $modalSaveBtn.querySelector(".modal__btn-icon--onload");
  icon.remove();
  $modalSaveBtn.removeAttribute("disabled");
  $modalSaveBtn.classList.remove("modal__btn--onload");
}

// Функция задержки окончания визуализации процесса отправки формы добавления или изменения записи

function dalayStopAddFormLoading() {
  timeoutID = setTimeout(stopAddFormLoading, 1000);
}

// События кнопки удаления записи в модальном окне

$modalDeleteBtn.addEventListener("click", () => {
  deleteBtnInModalLoading();
  dalayDeleteBtnInModalAction();
  dalayStopDeletBtnInModalLoading();
});

// Функция действия при нажатии кнопки удаления записи в модальном окне

async function deleteBtnInModalAction() {
  await deleteClientInDataBase();

  let filterList = await serverGetClients();

  for (let filterClient of filterList) {
    filterClient.fio =
      filterClient.surname +
      " " +
      filterClient.name +
      " " +
      filterClient.lastName;
  }

  createClientsTable(filterSummary(filterList));
  tooltipContactButtons();
  modalClose();
}

// Функция задержки отклика кнопки удаления записи в модальном окне

function dalayDeleteBtnInModalAction() {
  timeoutID = setTimeout(deleteBtnInModalAction, 1000);
}

// Функция визуализации процесса отклика кнопки удаления записи в модальном окне

function deleteBtnInModalLoading() {
  let clientDeleteInModalIcon = document.createElement("img");
  clientDeleteInModalIcon.classList.add("modal__btn-icon--onload");
  $modalDeleteBtn.setAttribute("disabled", "");
  $modalDeleteBtn.classList.add("modal__btn--onload");
  clientDeleteInModalIcon.src = "img/modal-btn-load.svg";
  $modalDeleteBtn.append(clientDeleteInModalIcon);
}

// Функция окончания визуализации процесса отклика кнопки удаления записи в модальном окне

function stopDeleteBtnInModalLoading() {
  let icon = $modalDeleteBtn.querySelector(".modal__btn-icon--onload");
  icon.remove();
  $modalDeleteBtn.removeAttribute("disabled");
  $modalDeleteBtn.classList.remove("modal__btn--onload");
}

// Функция задержки окончания визуализации процесса отклика кнопки изменения записи

function dalayStopDeletBtnInModalLoading() {
  timeoutID = setTimeout(stopDeleteBtnInModalLoading, 1000);
}

// События кнопки удаления клиента в модальном окне изменения записи

$modalDeleteClientBtn.addEventListener("click", async () => {
  await deleteClientInDataBase();

  let filterList = await serverGetClients();

  for (let filterClient of filterList) {
    filterClient.fio =
      filterClient.surname +
      " " +
      filterClient.name +
      " " +
      filterClient.lastName;
  }

  createClientsTable(filterSummary(filterList));
  tooltipContactButtons();
  modalClose();
});

// События кнопки добавления новой записи

$clientAddBtn.addEventListener("click", () => {
  buttonLocking($clientAddBtn);
  removeContacts();
  modalForAdding();
  clearInps();
  modalOpen();
  checkContactsNumber();
});

// События кнопки добавления контакта

$modalContactsBtn.addEventListener("click", (event) => {
  event.preventDefault();

  $modalContactsWrap.classList.add("modal__contacts-wrap--add-contacts");

  createContactInp("phone", "");
  customSelects();
  tooltipDelContactButtons();
  checkContactsNumber();
});

// Событие кнопки отмены добавления новой записи

$modalCancelBtn.addEventListener("click", () => {
  modalClose();
});

// Событие кнопки закрытия модального окна

$modalCloseBtn.addEventListener("click", () => {
  modalClose();
});

// Событие закрытия модального окна при клике за его пределами

$modal.addEventListener("click", (e) => {
  if (
    !e.target.classList.contains("modal__container") &&
    !e.target.closest(".modal__container") &&
    $modal.classList.contains("is-open")
  ) {
    modalClose();
  }
});

// Событие закрытия модального окна при нажатии клавиши Escape

window.addEventListener("keydown", (e) => {
  if (e.code == "Escape") {
    if ($modal.classList.contains("is-open")) {
      modalClose();
    }
  }
});

// Функция кастомизации селектов контактов

function customSelects() {
  const selects = document.querySelectorAll(".modal__contacts-select");

  for (let select of selects) {
    const choices = new Choices(select, {
      searchEnabled: false,
      sorter: () => {
        false;
      },
    });
  }
}

// Функция кастомизации тултипов контактов

function tooltipContactButtons() {
  let buttons = document.querySelectorAll(".clients__contacts-btn");

  for (let button of buttons) {
    const tooltip = new tippy(".clients__contacts-btn", {
      theme: "crm-theme",
      maxWidth: 250,
    });
  }
}

// Функция кастомизации тултипов кнопок удаления контактов

function tooltipDelContactButtons() {
  let buttons = document.querySelectorAll(".modal__contacts-del-btn");

  for (let button of buttons) {
    const tooltip = new tippy(".modal__contacts-del-btn", {
      theme: "crm-theme",
      maxWidth: 133,
    });
  }
}

// Функция сортировки записей таблицы

function sorting(list, dir, flag) {
  list = list.sort((a, b) => {
    let sort = a[flag] < b[flag];

    if (dir == false) sort = a[flag] > b[flag];

    if (sort) return -1;
  });
}

// События кнопок сортировки

for (let title of $tTitleSorts) {
  title.addEventListener("click", async () => {
    let sortList = await serverGetClients();

    for (let sortClient of sortList) {
      sortClient.fio =
        sortClient.surname + " " + sortClient.name + " " + sortClient.lastName;
    }

    let sortButton = title.querySelector(".clients__sort-btn");

    if (sortButton.classList.contains("turned")) {
      dir = false;
    } else {
      dir = true;
    }

    if (sortButton.closest(".clients__th_id")) {
      flag = "id";
    } else if (sortButton.closest(".clients__th_fio")) {
      flag = "fio";
    } else if (sortButton.closest(".clients__th_create-time")) {
      flag = "createdAt";
    } else {
      flag = "updatedAt";
    }

    let list = filterSummary(sortList);

    sorting(list, dir, flag);

    createClientsTable(list);

    tooltipContactButtons();

    sortButton.classList.toggle("turned");

    sortButton.focus();
  });
}

// Функция блокировки кнопки

function buttonLocking(button) {
  button.disabled = true;
}

// Функция разблокировки кнопки

function buttonUnlocking(button) {
  button.disabled = false;
}

// Функция фильтрации записей таблицы

function filterTable(list, prop, value) {
  return list.filter((client) => {
    if (client[prop].includes(value.trim())) return true;
  });
}

// Функция общей фильтрации

function filterSummary(list) {
  let filterList = [...list];

  if ($filterInp.value != "") {
    filterList = filterTable(list, "fio", $filterInp.value);
  }

  return filterList;
}

// Событие формы фильтрации

$filterInp.addEventListener("input", async (event) => {
  event.preventDefault();

  let filterList = await serverGetClients();

  for (let filterClient of filterList) {
    filterClient.fio =
      filterClient.surname +
      " " +
      filterClient.name +
      " " +
      filterClient.lastName;
  }

  timeoutID = setTimeout(tableInit, 300, filterSummary(filterList));
});

// Функция создания сообщения об ошибках валидации при отправке формы добавления или изменения клиента

function createErrorMessage(errorText, className) {
  let errorMessage = document.createElement("p");

  errorMessage.classList.add(className);

  errorMessage.textContent = errorText;

  return errorMessage;
}

// Функция отображения сообщения об ошибке валидации при отправке формы добавления или изменения клиента

function showErrorMessage(errorContaner, errorElem, input) {
  input.classList.add("is--invalid");
  errorContaner.append(errorElem);
}

// Функция удаления сообщения об ошибке валидации при отправке формы добавления или изменения клиента

function cleanErrorMessage(errorContaner, input) {
  if (input.classList.contains("is--invalid")) {
    let errorMessage = errorContaner.querySelector(".input-descr--invalid");
    input.classList.remove("is--invalid");
    errorMessage.remove();
  }
}

// Функция отрисовки поля с сообщениями об ошибках валидации в полях ввода имени и фамилии клиента

function showInputErrorMessages(inputs, errors = []) {
  for (let input of inputs) {
    let hasError = errors.find((error) => input.id === error.field);

    if (hasError) {
      cleanErrorMessage($modalInvalidWrap, input);

      let errorEl = createErrorMessage(
        hasError.message,
        "input-descr--invalid",
      );

      showErrorMessage($modalInvalidWrap, errorEl, input);
    } else {
      cleanErrorMessage($modalInvalidWrap, input);
    }
  }
}

// Функция отрисовки поля с сообщением об ошибке валидации в полях ввода контактов клиента

function showContactsErrorMessage(errors = []) {
  let emptyContacts = errors.find((error) => error.field === "contacts");

  if (emptyContacts) {
    cleanContactsError();
    addContactsError(emptyContacts.message);
  } else {
    cleanContactsError();
  }
}

// Функция добавления сообщения с текстом ошибки со стороны сервера при добавлении или изменении клиента

function addContactsError(errorText) {
  let errorEl = createErrorMessage(errorText, "contacts-descr--invalid");

  $modalInvalidWrap.append(errorEl);
}

// Функция удаления сообщения с текстом ошибки со стороны сервера при закрытии модального окна

function cleanContactsError() {
  let unknownError = $modalInvalidWrap.querySelector(
    ".contacts-descr--invalid",
  );

  if (unknownError) {
    unknownError.remove();
  }
}
