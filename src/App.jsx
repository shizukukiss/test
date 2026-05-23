import React, { useState, useEffect } from 'react';

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [active, setActive] = useState(false);
  const [todos, setTodos] = useState([]);
  const [dark, setDark] = useState(() => {
    let saved = localStorage.getItem('pomo_theme');
    if (saved === 'dark' || saved === null) return true;
    return false;
  });
  const [text, setText] = useState('');

  useEffect(() => {
    if (dark === true) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('pomo_theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('pomo_theme', 'light');
    }
  }, [dark]);

  function removeTodo(todoId) {
    console.log('remove item:', todoId);
    const result = todos.filter(item => item.id !== todoId);
    setTodos(result);
  }

  const createTodo = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      console.log('empty input');
      return;
    }
    const newItem = { id: Date.now(), text: text };
    setTodos([...todos, newItem]);
    setText('');
  };

  const getFormatTime = (s) => {
    let min = Math.floor(s / 60);
    let sec = s % 60;
    let mStr = min < 10 ? '0' + min : min;
    let sStr = sec < 10 ? '0' + sec : sec;
    return mStr + ':' + sStr;
  };

  useEffect(() => {
    let timerId = null;
    if (active === true && time > 0) {
      timerId = setInterval(() => { setTime(time - 1); }, 1000);
    } else if (time === 0) {
      setActive(false); 
      alert('Время вышло! Пора отдохнуть.');
    }
    return () => { clearInterval(timerId); };
  }, [active, time]);

  function skipPomo() {
    console.log('skip click');
    setActive(false); 
    setTime(0);
  }

  const resetPomo = () => {
    setActive(false);
    setTime(25 * 60);
  };

  return (
    <div className="min-h-screen bg-neutral p-6 text-neutral-content transition-colors duration-200">
      <header className="mb-8 border-b border-base-300 pb-4 flex justify-between items-center">
        <h1 className="text-xl font-black tracking-widest uppercase">Pomo.</h1>
        <button onClick={() => setDark(!dark)} className="btn btn-sm btn-ghost border border-base-300">
          {dark ? '☀️ Светлая' : '🌙 Тёмная'}
        </button>
      </header>

      <main className="max-w-md mx-auto space-y-6">
        <div className="card bg-base-100 p-6 text-center shadow-xl border border-base-300">
          <div className="text-5xl font-mono font-bold mb-6 tracking-wider">
            {getFormatTime(time)}
          </div>
          <div className="flex gap-2 justify-center flex-wrap">
            <button 
              onClick={() => setActive(!active)} 
              className={active ? "btn btn-sm btn-error px-4" : "btn btn-sm btn-neutral px-4"}
            >
              {active ? 'Пауза' : 'Старт'}
            </button>
            <button onClick={resetPomo} className="btn btn-sm btn-outline px-4">Сброс</button>
            <button onClick={skipPomo} className="btn btn-sm btn-ghost border border-base-300 px-4">Пропуск</button>
          </div>
        </div>

        <div className="card bg-base-100 p-6 shadow-xl border border-base-300">
          <h2 className="font-bold mb-3 text-sm">📋 Список задач</h2>
          <form onSubmit={createTodo} className="join w-full mb-4">
            <input 
              type="text" 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              placeholder="Что нужно сделать?" 
              className="input input-sm input-bordered join-item w-full bg-base-200 focus:outline-none placeholder:text-base-content/40 text-base-content" 
            />
            <button type="submit" className="btn btn-sm btn-neutral join-item">ок</button>
          </form>

          <div className="space-y-1 max-h-40 overflow-y-auto">
            {todos.length === 0 ? (
              <p className="text-xs text-center text-base-content/40 py-2">Задач пока нет</p>
            ) : (
              todos.map(item => {
                return (
                  <div key={item.id} className="flex justify-between items-center bg-base-200 p-2 rounded text-xs">
                    <span>{item.text}</span>
                    <button type="button" onClick={() => removeTodo(item.id)} className="text-error hover:underline ml-2">Удалить</button>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}