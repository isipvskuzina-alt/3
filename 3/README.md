1. ::before - добавляет контент ДО элемента
/* Добавляем иконку перед текстом кнопки */
#saveBtn::before {
    content: "✨";
    margin-right: 8px;
}

/* Добавляем иконку на визитку */
.card-preview::before {
    content: "📇";
    font-size: 30px;
    position: absolute;
    top: 10px;
    left: 15px;
    opacity: 0.3;
}

2. ::after - добавляет контент ПОСЛЕ элемента
/* Добавляем стрелку после текста кнопки */
#saveBtn::after {
    content: " →";
    margin-left: 8px;
    transition: margin 0.3s;
}

/* При наведении стрелка отъезжает */
#saveBtn:hover::after {
    margin-left: 15px;
}

/* Крестик для удаления на карточке */
.card-item::after {
    content: "✖";
    position: absolute;
    top: 8px;
    right: 10px;
    cursor: pointer;
}

3. Где ещё можно использовать
/* Добавление кавычек */
blockquote::before {
    content: '"';
    font-size: 30px;
}
blockquote::after {
    content: '"';
    font-size: 30px;
}

/* Добавление "новый" к новым товарам */
.product.new::after {
    content: " NEW!";
    color: red;
    font-weight: bold;
}

/* Очистка float */
.clearfix::after {
    content: "";
    display: table;
    clear: both;
}

4.  Объяснение Props (React)
Props - это способ передать данные из родительского компонента в дочерний:

// === РОДИТЕЛЬСКИЙ КОМПОНЕНТ ===
function App() {
    const user = {
        name: 'Иван',
        age: 25
    };
    
    return (
        <UserCard 
            name={user.name}      // Передаём пропс name
            age={user.age}        // Передаём пропс age
            isAdmin={true}        // Передаём булевый пропс
        />
    );
}

// === ДОЧЕРНИЙ КОМПОНЕНТ ===
function UserCard(props) {
    // props = { name: 'Иван', age: 25, isAdmin: true }
    
    return (
        <div>
            <h2>{props.name}</h2>
            <p>Возраст: {props.age}</p>
            {props.isAdmin && <span>👑 Админ</span>}
        </div>
    );
}

// === ИЛИ С ДЕСТРУКТУРИЗАЦИЕЙ ===
function UserCard({ name, age, isAdmin }) {
    return (
        <div>
            <h2>{name}</h2>
            <p>Возраст: {age}</p>
            {isAdmin && <span>👑 Админ</span>}
        </div>
    );
}

Особенности props:

Только для чтения (нельзя изменять)

Передаются сверху вниз

Могут быть любые типы: строки, числа, массивы, объекты, функции