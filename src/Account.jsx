import React, {useEffect, useState} from 'react';
import {createPortal} from 'react-dom';

async function request(path, body) {
  const response = await fetch('/api/' + path, {method: body ? 'POST' : 'GET', credentials: 'same-origin', headers: body ? {'Content-Type':'application/json'} : {}, body: body ? JSON.stringify(body) : undefined});
  const type = response.headers.get('content-type') || '';
  if (!type.includes('application/json')) throw new Error('Сервер аккаунтов недоступен. Запустите Go-сервер.');
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Не удалось выполнить запрос');
  return data;
}

export default function Account() {
  const [user,setUser]=useState(null), [open,setOpen]=useState(false), [mode,setMode]=useState('login');
  const [error,setError]=useState(''), [busy,setBusy]=useState(false);
  useEffect(()=>{request('me').then(setUser).catch(()=>{})},[]);
  useEffect(()=>{if(!open)return;const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    const form=new FormData(event.currentTarget);
    try {const values={email:form.get('email'),password:form.get('password')};if(mode==='register')values.name=form.get('name');setUser(await request(mode,values));} catch(e){setError(e.message)} finally{setBusy(false)}
  }
  async function logout(){setError('');try{await request('logout',{});setUser(null);setMode('login')}catch(e){setError(e.message)}}
  return <><button className="account-open" onClick={()=>{setError('');setOpen(true)}}>{user?'КАБИНЕТ':'ВОЙТИ'} ↗</button>{open&&createPortal(<div className="overlay" onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section className="order-modal account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><div className="modal-top"><span>ЛИЧНЫЙ КАБИНЕТ</span><button onClick={()=>setOpen(false)} aria-label="Закрыть">×</button></div>{user?<><h2 id="account-title">Привет, {user.name}.</h2><dl className="account-details"><dt>ПОЧТА</dt><dd>{user.email}</dd></dl><button className="account-submit" onClick={logout}>ВЫЙТИ ИЗ АККАУНТА ↗</button>{error&&<p role="alert">{error}</p>}</>:<><h2 id="account-title">{mode==='login'?'Вход в аккаунт.':'Создать аккаунт.'}</h2><p className="account-intro">{mode==='login'?'Введите почту и пароль, чтобы продолжить.':'Заполните данные, чтобы создать профиль.'}</p><form onSubmit={submit}>{mode==='register'&&<label>ИМЯ<input name="name" autoComplete="name" minLength="2" maxLength="60" required/></label>}<label>ПОЧТА<input name="email" type="email" autoComplete="email" required/></label><label>ПАРОЛЬ<input name="password" type="password" autoComplete={mode==='login'?'current-password':'new-password'} minLength="8" maxLength="72" required/></label>{error&&<p className="account-error" role="alert">{error}</p>}<button className="account-submit" type="submit" disabled={busy}>{busy?'ПОДОЖДИТЕ…':mode==='login'?'ВОЙТИ ↗':'ЗАРЕГИСТРИРОВАТЬСЯ ↗'}</button></form><button className="account-switch" onClick={()=>{setError('');setMode(mode==='login'?'register':'login')}}>{mode==='login'?'Нет аккаунта? Зарегистрироваться':'Уже есть аккаунт? Войти'}</button></>}</section></div>, document.body)}</>;
}
