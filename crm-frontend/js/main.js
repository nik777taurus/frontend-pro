// Адрес сервера

const SERVER_URL = 'http://localhost:3000';

// Флаг модального окна

let modalAction = 'adding';

// Модифицируемый объект клиента

let modifyClient = {};

// Функция отправки данных на сервер

async function serverAddClient(obj) {
  let response = await fetch(SERVER_URL + '/api/clients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obj),
  });

  let data = await response.json();

  return data;
}

// Функции получения данных с сервера

async function serverGetClients() {
  let response = await fetch(SERVER_URL + '/api/clients', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  let data = await response.json();

  return data;
}

async function serverGetClient(id) {
  let response = await fetch(SERVER_URL + '/api/clients/' + id, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  let data = await response.json();

  return data;
}

// Функция удаления данных с сервера

async function serverDeleteClient(id) {
  let response = await fetch(SERVER_URL + '/api/clients/' + id, {
    method: 'DELETE',
  });

  let data = await response.json();

  return data;
}

// Функция изменения данных на сервере

async function serverChangeClient(id, obj) {
  let response = await fetch(SERVER_URL + '/api/clients/' + id, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(obj),
  });

  let data = await response.json();

  return data;
}

// Получение базы данных при наличии информации на сервере

let serverData = await serverGetClients();

let listData = [];

if (serverData != null) {
  listData = serverData;
}

// Создание элементов

const $tBody = document.getElementById('clients-tbody');

const $clientAddBtn = document.getElementById('clients-btn');

const $modal = document.querySelector('.modal');
const $modalContainer = document.querySelector('.modal__container');

const $modalAddTitle = document.querySelector('.modal__add-title');
const $modalModifyTitle = document.querySelector('.modal__modify-title');
const $modalDeleteTitle = document.querySelector('.modal__delete-title');

const $modalDeleteDescr = document.querySelector('.modal__delete-descr');

const $addForm = document.getElementById('add-form');
const $modalInps = document.querySelectorAll('.modal__inp');
const $surnameInp = document.getElementById('modal-surname-inp');
const $nameInp = document.getElementById('modal-name-inp');
const $lastnameInp = document.getElementById('modal-lastname-inp');

const $modalContactsWrap = document.querySelector('.modal__contacts-wrap');
const $modalContactsList = document.querySelector('.modal__contacts-list');
const $modalContactsBtn = document.querySelector('.modal__contacts-btn');

const $modalSaveBtn = document.querySelector('.modal__save-btn');
const $modalDeleteBtn = document.querySelector('.modal__delete-btn');

const $modalCancelBtn = document.getElementById('cancel-btn');
const $modalCloseBtn = document.getElementById('close-btn');

// Функция форматирования даты и времени

function formatDate(date) {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();
  let hours = date.getHours();
  let minutes = date.getMinutes();

  function digitAdd(item) {
    item = item < 10 ? '0' + item : item;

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
    input.value = '';
  }
}

// Функция изменения стиля списка контактов

function changeContactsListStyle() {
  if (document.querySelector('.modal__contacts-item') != null) {
    $modalContactsWrap.classList.add('modal__contacts-wrap--add-contacts');
    $modalContactsList.classList.add('modal__contacts-list--add-contacts');
  } else {
    $modalContactsWrap.classList.remove('modal__contacts-wrap--add-contacts');
    $modalContactsList.classList.remove('modal__contacts-list--add-contacts');
  }
}

// Функция удаления пустых контактов

function removeContacts() {
  let contacts = document.querySelectorAll('.modal__contacts-item');

  for (let contact of contacts) {
    contact.remove();
  }
}

// Функция отрисовки поля ввода контакта

function createContactInp(type, value) {
  const $modalContactsItem = document.createElement('li');
  const $modalContactsSelect = document.createElement('select');
  const $modalContactsInp = document.createElement('input');
  const $modalContactsDeleteButton = document.createElement('button');
  const $selectOptionPhone = document.createElement('option');
  const $selectOptionAddPhone = document.createElement('option');
  const $selectOptionMail = document.createElement('option');
  const $selectOptionVk = document.createElement('option');
  const $selectOptionFb = document.createElement('option');
  const $selectOptionTw = document.createElement('option');

  $selectOptionPhone.value = 'phone';
  $selectOptionAddPhone.value = 'add-phone';
  $selectOptionMail.value = 'email';
  $selectOptionVk.value = 'vk';
  $selectOptionFb.value = 'fb';
  $selectOptionTw.value = 'tw';

  $selectOptionPhone.textContent = 'Телефон';
  $selectOptionAddPhone.textContent = 'Доп. телефон';
  $selectOptionMail.textContent = 'Email';
  $selectOptionVk.textContent = 'VK';
  $selectOptionFb.textContent = 'Facebook';
  $selectOptionTw.textContent = 'Twitter';

  $modalContactsInp.placeholder = 'Введите данные контакта';

  $modalContactsItem.classList.add('modal__contacts-item', 'flex');
  $modalContactsSelect.classList.add('modal__contacts-select');
  $modalContactsInp.classList.add('modal__contacts-inp');
  $modalContactsDeleteButton.classList.add('modal__contacts-del-btn', 'btn-reset');

  $modalContactsSelect.append($selectOptionPhone);
  $modalContactsSelect.append($selectOptionAddPhone);
  $modalContactsSelect.append($selectOptionMail);
  $modalContactsSelect.append($selectOptionVk);
  $modalContactsSelect.append($selectOptionFb);
  $modalContactsSelect.append($selectOptionTw);
  $modalContactsItem.append($modalContactsSelect);
  $modalContactsItem.append($modalContactsInp);
  $modalContactsItem.append($modalContactsDeleteButton);
  $modalContactsList.append($modalContactsItem);

  const $selectOptions = $modalContactsSelect.getElementsByTagName('option');
  const $selectOptionsValues = [];

  for (let option of $selectOptions) {
    $selectOptionsValues.push(option.value);
  }

  let index = $selectOptionsValues.indexOf(type);

  $modalContactsSelect.options[index].selected = true;

  $modalContactsInp.value = value;

  // События кнопки удаления контакта

  $modalContactsDeleteButton.addEventListener('click', (event) => {
    event.preventDefault();

    $modalContactsItem.classList.add('none');

    let items = document.querySelectorAll('.modal__contacts-item');
    let sum = 0;

    for (let item of items) {
      if (item.classList.contains('none')) {
        sum++;
      }
    }

    if (items.length === sum) {
      $modalContactsWrap.classList.remove('modal__contacts-wrap--add-contacts');
      $modalContactsList.classList.remove('modal__contacts-list--add-contacts');
    }
  });
}

// Функция удаления контактов перед передачей данных на сервер

function deleteContactsToServer(arr) {
  let res = [];

  for (let el of arr) {
    if (!el.classList.contains('none')) {
      res.push(el);
    }
  }

  return res;
}

// Функция получения данных одного контакта

function getContact(item) {
  let select = item.querySelector('.modal__contacts-select');
  let input = item.querySelector('.modal__contacts-inp');
  let contactKey = select.value;
  let contactValue = input.value;

  return {
    contactKey,
    contactValue,
  };
}

// Функция добавления записи из формы в базу данных

async function addClientToDataBase() {
  let items = document.querySelectorAll('.modal__contacts-item');
  let notDeletedItems = deleteContactsToServer(items);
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
  }

  await serverAddClient(newClientObj);
}

// Функция изменения записи из формы в базе данных

async function modifyClientInDateBase() {
  let modClientObj = modifyClient;
  let items = document.querySelectorAll('.modal__contacts-item');
  let notDeletedItems = deleteContactsToServer(items);
  let contactsArr  = [];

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

// Функция добавления данных в форму из базы данных

async function addClientToForm(id) {
  let client = await serverGetClient(id);

  modifyClient = client;

  let contactsArr = client.contacts;

  $surnameInp.value = client.surname;
  $nameInp.value = client.name;
  $lastnameInp.value = client.lastName;

  for (let contact of contactsArr) {
    createContactInp(contact.type, contact.value);
  }
}

// Функция преобразования модального окна для добавления записи

function modalForAdding() {
  modalAction = 'adding';

  $modalAddTitle.classList.remove('none');
  $modalModifyTitle.classList.add('none');
  $modalDeleteTitle.classList.add('none');

  $modalDeleteDescr.classList.add('none');

  $modalSaveBtn.classList.add('block');
  $modalDeleteBtn.classList.add('none');
  $modalSaveBtn.classList.remove('none');
  $modalDeleteBtn.classList.remove('block');

  $addForm.classList.remove('none');

  changeContactsListStyle();
}

// Функция преобразования модального окна для изменения записи

function modalForModify() {
  modalAction = 'modify';

  $modalAddTitle.classList.add('none');
  $modalModifyTitle.classList.remove('none');
  $modalDeleteTitle.classList.add('none');

  $modalDeleteDescr.classList.add('none');

  $modalSaveBtn.classList.add('block');
  $modalDeleteBtn.classList.add('none');
  $modalSaveBtn.classList.remove('none');
  $modalDeleteBtn.classList.remove('block');

  $addForm.classList.remove('none');

  changeContactsListStyle();
}

// Функция преобразования модального окна для удаления записи

function modalForDelete(client, clientTr) {
  modalAction = 'delete';

  $modalAddTitle.classList.add('none');
  $modalModifyTitle.classList.add('none');
  $modalDeleteTitle.classList.remove('none');

  $modalDeleteDescr.classList.remove('none');

  $modalSaveBtn.classList.add('none');
  $modalDeleteBtn.classList.add('block');
  $modalSaveBtn.classList.remove('block');
  $modalDeleteBtn.classList.remove('none');

  $addForm.classList.add('none');

  // Событие кнопки удаления записи

  $modalDeleteBtn.addEventListener('click', async () => {
    await serverDeleteClient(client.id);
    clientTr.remove();
    modalClose();
  });
}

// Функция открытия модального окна

function modalOpen() {
  $modal.classList.add('is-open');
  $modalContainer.classList.add('drop-down');
}

// Функция закрытия модального окна

function modalClose() {
  $modalContainer.classList.remove('drop-down');
  $modal.classList.remove('is-open');
}

// Функция отрисовки одной записи

function createClientTr(client) {
  const $clientTr = document.createElement('tr');
  const $clientID = document.createElement('td');
  const $clientFIO = document.createElement('td');
  const $clientCreate = document.createElement('td');
  const $clientChange = document.createElement('td');
  const $clientContacts = document.createElement('td');
  const $clientActions = document.createElement('td');
  const $clientCreateDate = document.createElement('span');
  const $clientCreateTime = document.createElement('span');
  const $clientChangeDate = document.createElement('span');
  const $clientChangeTime = document.createElement('span');
  const $clientContactsWrap = document.createElement('div');
  const $clientChangeBtn = document.createElement('button');
  const $clientDeleteBtn = document.createElement('button');

  // События кнопки изменения записи

  $clientChangeBtn.addEventListener('click', async () => {
    removeContacts();
    await addClientToForm(client.id);
    customSelects();
    modalForModify();
    modalOpen();
  });

  // События кнопки удаления записи

  $clientDeleteBtn.addEventListener('click', () => {
    modalForDelete(client, $clientTr);
    modalOpen();
  });

  // Подготовка

  let creation = new Date(client.createdAt);
  let change = new Date(client.updatedAt);
  let contactsArr = client.contacts;
  let contactsList = [];

  client.fio = client.surname + ' ' + client.name + ' ' + client.lastName;
  client.createDate = `${formatDate(creation).day}.${formatDate(creation).month}.${formatDate(creation).year}`;
  client.createTime = `${formatDate(creation).hours}:${formatDate(creation).minutes}`;
  client.changeDate = `${formatDate(change).day}.${formatDate(change).month}.${formatDate(change).year}`;
  client.changeTime = `${formatDate(change).hours}:${formatDate(change).minutes}`;

  // Функция добавления контакта в запись

  function addClientContact(contact) {
    const $clientContactsBtn = document.createElement('button');
    const $clientContactsImg = document.createElement('img');

    $clientContactsBtn.classList.add('clients__contacts-btn', 'btn-reset');
    $clientContactsImg.classList.add('clients__contacts-img');

    switch (contact.type) {
      case 'phone':
        $clientContactsImg.src = 'img/contact-phone.svg';
        $clientContactsImg.alt = 'Телефон';
        $clientContactsBtn.setAttribute('data-tippy-content', `Phone: ${contact.value}`);
        break;
      case 'add-phone':
        $clientContactsImg.src = 'img/contact-phone.svg';
        $clientContactsImg.alt = 'Доп. телефон';
        $clientContactsBtn.setAttribute('data-tippy-content', `Additional Phone: ${contact.value}`);
        break;
      case 'email':
        $clientContactsImg.src = 'img/contact-mail.svg';
        $clientContactsImg.alt = 'Email';
        $clientContactsBtn.setAttribute('data-tippy-content', `E-mail: ${contact.value}`);
        break;
      case 'vk':
        $clientContactsImg.src = 'img/contact-vk.svg';
        $clientContactsImg.alt = 'VK';
        $clientContactsBtn.setAttribute('data-tippy-content', `VK: ${contact.value}`);
        break;
      case 'fb':
        $clientContactsImg.src = 'img/contact-fb.svg';
        $clientContactsImg.alt = 'Facebook';
        $clientContactsBtn.setAttribute('data-tippy-content', `Facebook: ${contact.value}`);
        break;
      default:
        $clientContactsImg.src = 'img/contact-tw.svg';
        $clientContactsImg.alt = 'Twitter';
        $clientContactsBtn.setAttribute('data-tippy-content', `Twitter: ${contact.value}`);
        break;
    }

    $clientContactsBtn.append($clientContactsImg);
    $clientContactsWrap.append($clientContactsBtn);
  }

  // Функция сворачивания списка контактов

  function collapseContactsList(list) {
    for (let i = 4; i <= list.length - 1; i++) {
      list[i].classList.add('none');
    }
  }

  // Функция создания счетчика свернутых контактов

  function createCounterHiddenContacts(list) {
    let clientContactsCounterBtn = document.createElement('button');

    clientContactsCounterBtn.classList.add('clients__counter-btn', 'btn-reset');

    clientContactsCounterBtn.textContent = `+${list.length - 4}`;

    clientContactsCounterBtn.addEventListener('click', () => {
      expandContactsList(list);
      clientContactsCounterBtn.classList.add('none');
      $clientContactsWrap.classList.add('is-expand');
    });

    $clientContactsWrap.append(clientContactsCounterBtn);

    // Событие сворачивания списка контактов при клике за его пределами

    document.addEventListener('click', (e) => {
      if (!e.target.classList.contains('is-expand') && !e.target.closest('.is-expand')) {
        collapseContactsList(contactsList);
        $clientContactsWrap.classList.remove('is-expand');
        clientContactsCounterBtn.classList.remove('none');
      }
    });
  }

  // Функция разворачивания списка контактов

  function expandContactsList(list) {
    for (let i = 4; i <= list.length - 1; i++) {
      list[i].classList.remove('none');
    }
  }

  // Отрисовка

  $clientID.textContent = client.id;
  $clientFIO.textContent = client.fio;
  $clientCreateDate.textContent = client.createDate;
  $clientCreateTime.textContent = client.createTime;
  $clientChangeDate.textContent = client.changeDate;
  $clientChangeTime.textContent = client.changeTime;
  $clientChangeBtn.textContent = 'Изменить';
  $clientDeleteBtn.textContent = 'Удалить';

  $clientTr.classList.add('clients__tr');
  $clientID.classList.add('clients__td_id');
  $clientFIO.classList.add('clients__td_fio');
  $clientCreate.classList.add('clients__td_create-time-and-date');
  $clientCreateDate.classList.add('clients__create-date');
  $clientCreateTime.classList.add('clients__create-time');
  $clientChange.classList.add('clients__td_change-time-and-date');
  $clientChangeDate.classList.add('clients__change-date');
  $clientChangeTime.classList.add('clients__change-time');
  $clientContacts.classList.add('clients__td_contacts');
  $clientContactsWrap.classList.add('clients__contacts-wrap', 'list-reset', 'flex');
  $clientActions.classList.add('clients__td_actions');
  $clientChangeBtn.classList.add('clients__change-btn', 'btn-reset');
  $clientDeleteBtn.classList.add('clients__delete-btn', 'btn-reset');

  for (let contact of contactsArr) {
    addClientContact(contact);
  }

  contactsList = $clientContactsWrap.querySelectorAll('.clients__contacts-btn');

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
  $tBody.innerHTML = '';

  let copyList = [...list];

  for (let item of copyList) {
    createClientTr(item);
  }
}

// Первая отрисовка таблицы

createClientsTable(listData);

// События формы добавления или изменения записи

$addForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (modalAction == 'adding') {
    await addClientToDataBase();
  } else if (modalAction == 'modify') {
    await modifyClientInDateBase();
  }

  createClientsTable(await serverGetClients());

  modalClose();
});

// События кнопки добавления новой записи

$clientAddBtn.addEventListener('click', () => {
  removeContacts();
  modalForAdding();
  clearInps();
  modalOpen();
});

// События кнопки добавления контакта

$modalContactsBtn.addEventListener('click', (event) => {
  event.preventDefault();

  $modalContactsWrap.classList.add('modal__contacts-wrap--add-contacts');
  $modalContactsList.classList.add('modal__contacts-list--add-contacts');

  createContactInp('phone', '');
  customSelects();
});

// Событие кнопки отмены добавления новой записи

$modalCancelBtn.addEventListener('click', () => {
  modalClose();
});

// Событие кнопки закрытия модального окна

$modalCloseBtn.addEventListener('click', () => {
  modalClose();
});

// Событие закрытия модального окна при клике за его пределами

$modal.addEventListener('click', (e) => {
  if (!e.target.classList.contains('modal__container') && !e.target.closest('.modal__container') && $modal.classList.contains('is-open')) {
    modalClose();
  }
});

// Событие закрытия модального окна при нажатии клавиши Escape

window.addEventListener('keydown', (e) => {
  if (e.code == 'Escape') {
    if ($modal.classList.contains('is-open')) {
      modalClose();
    }
  }
});

// Функция кастомизации селектов контактов

function customSelects() {
  const selects = document.querySelectorAll('.modal__contacts-select');

  for (let select of selects) {
    const choices = new Choices(select, {
      searchEnabled: false,
      sorter: () => { false },
    });
  }
}

// Функция кастомизации тултипов

(() => {
  tippy('.clients__contacts-btn', {
    theme: 'crm-theme',
    maxWidth: 133,
  });
})();
