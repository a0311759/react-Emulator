// React playground: edit several files, press Run, the page is compiled in your browser (tx.js + acorn) and run with real React.
const $ = id => document.getElementById(id), code = $('code'), out = $('out'), hlc = $('hlc');
const CFG = {"title": "React Playground", "key": "rx-project", "pending": "rx-pending", "exts": ["tsx", "ts", "jsx", "js", "css", "json"], "newDefault": "Component.tsx", "zipName": "react-project.zip", "jsxInJs": true, "lang": {"tsx": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false"], "lib": ["useState()", "useEffect()", "useRef()", "useMemo()", "useCallback()", "useReducer()", "useContext()", "createContext()", "useId()", "useTransition()", "useDeferredValue()", "memo()", "createRoot()", "React.Fragment", "console.log()", "document.getElementById()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "JSON.stringify()", "Math.random()", "Math.floor()", "Object.entries()", "Array.from()", "Promise.resolve()"], "mem": ["map()", "filter()", "reduce()", "find()", "some()", "every()", "includes()", "push()", "slice()", "join()", "split()", "trim()", "toFixed()", "toUpperCase()", "toLowerCase()", "then()", "length", "current", "target.value", "preventDefault()", "stopPropagation()"], "snip": {"rfc": "function $0() {\n  return (\n    <div></div>\n  );\n}", "comp": "export default function $0() {\n  return (\n    <div></div>\n  );\n}", "us": "const [$0, set] = useState();", "ue": "useEffect(() => {\n  $0\n  return () => {};\n}, []);", "ur": "const $0 = useRef(null);", "um": "const $0 = useMemo(() => {\n  return ;\n}, []);", "ucb": "const $0 = useCallback(() => {\n}, []);", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "map": "{$0.map(item => (\n  <li key={item.id}>{item.name}</li>\n))}", "imp": "import $0 from './';", "impr": "import { useState } from 'react';", "log": "console.log($0);", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}"}, "colon": false}, "ts": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false"], "lib": ["useState()", "useEffect()", "useRef()", "useMemo()", "useCallback()", "useReducer()", "useContext()", "createContext()", "useId()", "useTransition()", "useDeferredValue()", "memo()", "createRoot()", "React.Fragment", "console.log()", "document.getElementById()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "JSON.stringify()", "Math.random()", "Math.floor()", "Object.entries()", "Array.from()", "Promise.resolve()"], "mem": ["map()", "filter()", "reduce()", "find()", "some()", "every()", "includes()", "push()", "slice()", "join()", "split()", "trim()", "toFixed()", "toUpperCase()", "toLowerCase()", "then()", "length", "current", "target.value", "preventDefault()", "stopPropagation()"], "snip": {"rfc": "function $0() {\n  return (\n    <div></div>\n  );\n}", "comp": "export default function $0() {\n  return (\n    <div></div>\n  );\n}", "us": "const [$0, set] = useState();", "ue": "useEffect(() => {\n  $0\n  return () => {};\n}, []);", "ur": "const $0 = useRef(null);", "um": "const $0 = useMemo(() => {\n  return ;\n}, []);", "ucb": "const $0 = useCallback(() => {\n}, []);", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "map": "{$0.map(item => (\n  <li key={item.id}>{item.name}</li>\n))}", "imp": "import $0 from './';", "impr": "import { useState } from 'react';", "log": "console.log($0);", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}"}, "colon": false}, "jsx": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false"], "lib": ["useState()", "useEffect()", "useRef()", "useMemo()", "useCallback()", "useReducer()", "useContext()", "createContext()", "useId()", "useTransition()", "useDeferredValue()", "memo()", "createRoot()", "React.Fragment", "console.log()", "document.getElementById()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "JSON.stringify()", "Math.random()", "Math.floor()", "Object.entries()", "Array.from()", "Promise.resolve()"], "mem": ["map()", "filter()", "reduce()", "find()", "some()", "every()", "includes()", "push()", "slice()", "join()", "split()", "trim()", "toFixed()", "toUpperCase()", "toLowerCase()", "then()", "length", "current", "target.value", "preventDefault()", "stopPropagation()"], "snip": {"rfc": "function $0() {\n  return (\n    <div></div>\n  );\n}", "comp": "export default function $0() {\n  return (\n    <div></div>\n  );\n}", "us": "const [$0, set] = useState();", "ue": "useEffect(() => {\n  $0\n  return () => {};\n}, []);", "ur": "const $0 = useRef(null);", "um": "const $0 = useMemo(() => {\n  return ;\n}, []);", "ucb": "const $0 = useCallback(() => {\n}, []);", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "map": "{$0.map(item => (\n  <li key={item.id}>{item.name}</li>\n))}", "imp": "import $0 from './';", "impr": "import { useState } from 'react';", "log": "console.log($0);", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}"}, "colon": false}, "js": {"kw": ["const", "let", "var", "function", "return", "if", "else", "for", "while", "do", "switch", "case", "break", "continue", "new", "this", "class", "extends", "constructor", "super", "async", "await", "try", "catch", "finally", "throw", "typeof", "instanceof", "of", "in", "import", "export", "from", "default", "null", "undefined", "true", "false"], "lib": ["useState()", "useEffect()", "useRef()", "useMemo()", "useCallback()", "useReducer()", "useContext()", "createContext()", "useId()", "useTransition()", "useDeferredValue()", "memo()", "createRoot()", "React.Fragment", "console.log()", "document.getElementById()", "setTimeout()", "setInterval()", "clearInterval()", "fetch()", "JSON.stringify()", "Math.random()", "Math.floor()", "Object.entries()", "Array.from()", "Promise.resolve()"], "mem": ["map()", "filter()", "reduce()", "find()", "some()", "every()", "includes()", "push()", "slice()", "join()", "split()", "trim()", "toFixed()", "toUpperCase()", "toLowerCase()", "then()", "length", "current", "target.value", "preventDefault()", "stopPropagation()"], "snip": {"rfc": "function $0() {\n  return (\n    <div></div>\n  );\n}", "comp": "export default function $0() {\n  return (\n    <div></div>\n  );\n}", "us": "const [$0, set] = useState();", "ue": "useEffect(() => {\n  $0\n  return () => {};\n}, []);", "ur": "const $0 = useRef(null);", "um": "const $0 = useMemo(() => {\n  return ;\n}, []);", "ucb": "const $0 = useCallback(() => {\n}, []);", "for": "for (let i = 0; i < $0; i++) {\n  \n}", "if": "if ($0) {\n  \n}", "map": "{$0.map(item => (\n  <li key={item.id}>{item.name}</li>\n))}", "imp": "import $0 from './';", "impr": "import { useState } from 'react';", "log": "console.log($0);", "try": "try {\n  $0\n} catch (err) {\n  console.error(err);\n}"}, "colon": false}, "css": {"kw": ["display", "flex", "grid", "block", "inline", "none", "position", "absolute", "relative", "fixed", "sticky", "color", "background", "border", "margin", "padding", "width", "height", "max-width", "min-width", "font-size", "font-family", "font-weight", "line-height", "text-align", "text-decoration", "transition", "transform", "animation", "opacity", "overflow", "gap", "align-items", "justify-content", "flex-direction", "flex-wrap", "grid-template-columns", "box-shadow", "border-radius", "cursor", "content", "z-index", "top", "left", "right", "bottom", "center", "solid", "important", "var", "calc", "rgb", "rgba", "hsl"], "lib": ["@media", "@keyframes", ":root", ":hover", ":focus", ":nth-child()", ":not()", "::before", "::after", "linear-gradient()", "repeat()", "minmax()", "clamp()"], "mem": [], "snip": {"flex": "display: flex;\nalign-items: center;\njustify-content: center;\ngap: 8px;", "grid": "display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 12px;", "media": "@media (max-width: 600px) {\n  $0\n}", "rule": ".name {\n  $0\n}"}, "colon": false}, "json": {"kw": ["true", "false", "null"], "lib": [], "mem": [], "snip": {}, "colon": false}}, "template": function(n, base, k){
    if(k === 'css') return '/* ' + n + ' */\n';
    if(k === 'json') return '{\n  \n}\n';
    if(k === 'tsx'){ const name = base.replace(/[^A-Za-z0-9_$]/g, '') || 'Component'; const N = name[0].toUpperCase() + name.slice(1); return 'interface ' + N + 'Props {\n  title?: string;\n}\n\nexport default function ' + N + '({ title = "' + N + '" }: ' + N + 'Props) {\n  return <div>{title}</div>;\n}\n'; }
    if(k === 'ts') return '// ' + n + '\nexport function hello(name: string): string {\n  return "hello " + name;\n}\n';
    if(k === 'jsx'){ const name = base.replace(/[^A-Za-z0-9_$]/g, '') || 'Component'; const N = name[0].toUpperCase() + name.slice(1); return 'export default function ' + N + '() {\n  return (\n    <div>\n      <h2>' + N + '</h2>\n    </div>\n  );\n}\n'; }
    return '// ' + n + '\nexport function hello() {\n  return "hello";\n}\n';
  }};
const EX = [{"name": "Counter (3 files)", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n", "App.jsx": "import Counter from './Counter';\n\nexport default function App() {\n  return (\n    <div className=\"app\">\n      <h1>Hello, React!</h1>\n      <p>Edit the files in the tabs above, then press Run.</p>\n      <Counter start={0} />\n    </div>\n  );\n}\n", "Counter.jsx": "import { useState } from 'react';\n\nexport default function Counter({ start = 0 }) {\n  const [count, setCount] = useState(start);\n\n  return (\n    <div className=\"counter\">\n      <button onClick={() => setCount(count - 1)}>-</button>\n      <strong style={{ margin: '0 12px', fontSize: 24 }}>{count}</strong>\n      <button onClick={() => setCount(count + 1)}>+</button>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "App.jsx"}, {"name": "Todo list", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n", "App.jsx": "import { useState } from 'react';\n\nexport default function App() {\n  const [todos, setTodos] = useState([\n    { id: 1, text: 'Learn JSX', done: true },\n    { id: 2, text: 'Learn state', done: false },\n  ]);\n  const [text, setText] = useState('');\n\n  function add(e) {\n    e.preventDefault();\n    if (!text.trim()) return;\n    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);\n    setText('');\n  }\n  const toggle = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));\n  const remove = (id) => setTodos(todos.filter(t => t.id !== id));\n  const left = todos.filter(t => !t.done).length;\n\n  return (\n    <div className=\"app\">\n      <h1>Todo ({left} left)</h1>\n      <form onSubmit={add}>\n        <input value={text} onChange={e => setText(e.target.value)} placeholder=\"What needs doing?\" />\n        {' '}<button>Add</button>\n      </form>\n      <ul>\n        {todos.map(t => (\n          <li key={t.id} className={t.done ? 'done' : ''}>\n            <span onClick={() => toggle(t.id)}>{t.text}</span>\n            <button className=\"x\" onClick={() => remove(t.id)}>x</button>\n          </li>\n        ))}\n      </ul>\n      {todos.length === 0 && <p>Nothing to do!</p>}\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\nul { list-style: none; padding: 0; }\nli { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #eee; }\nli span { flex: 1; cursor: pointer; }\nli.done span { text-decoration: line-through; color: #9ca3af; }\n.x { background: #ef4444; padding: 2px 8px; }\n"}, "active": "App.jsx"}, {"name": "Effects: timer and ref", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n", "App.jsx": "import Stopwatch from './Stopwatch';\n\nexport default function App() {\n  return (\n    <div className=\"app\">\n      <h1>Stopwatch</h1>\n      <Stopwatch />\n    </div>\n  );\n}\n", "Stopwatch.jsx": "import { useState, useEffect, useRef } from 'react';\n\nexport default function Stopwatch() {\n  const [running, setRunning] = useState(false);\n  const [ms, setMs] = useState(0);\n  const inputRef = useRef(null);\n\n  // runs after render whenever \"running\" changes; the returned function cleans up\n  useEffect(() => {\n    if (!running) return;\n    const id = setInterval(() => setMs(m => m + 100), 100);\n    console.log('timer started');\n    return () => { clearInterval(id); console.log('timer stopped'); };\n  }, [running]);\n\n  useEffect(() => { document.title = 'Elapsed: ' + (ms / 1000).toFixed(1) + 's'; }, [ms]);\n\n  return (\n    <div>\n      <div style={{ fontSize: 40, fontVariantNumeric: 'tabular-nums' }}>{(ms / 1000).toFixed(1)}s</div>\n      <button onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button>{' '}\n      <button onClick={() => { setRunning(false); setMs(0); inputRef.current.focus(); }}>Reset</button>\n      <p><input ref={inputRef} placeholder=\"focused after Reset\" /></p>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "Stopwatch.jsx"}, {"name": "Context + reducer (cart)", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport { CartProvider } from './CartContext';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(\n  <CartProvider>\n    <App />\n  </CartProvider>\n);\n", "CartContext.jsx": "import { createContext, useContext, useReducer } from 'react';\n\nconst CartContext = createContext(null);\n\nfunction reducer(state, action) {\n  switch (action.type) {\n    case 'add': {\n      const found = state.find(i => i.id === action.item.id);\n      if (found) return state.map(i => i.id === found.id ? { ...i, qty: i.qty + 1 } : i);\n      return [...state, { ...action.item, qty: 1 }];\n    }\n    case 'remove':\n      return state.filter(i => i.id !== action.id);\n    case 'clear':\n      return [];\n    default:\n      throw new Error('Unknown action: ' + action.type);\n  }\n}\n\nexport function CartProvider({ children }) {\n  const [items, dispatch] = useReducer(reducer, []);\n  return <CartContext.Provider value={{ items, dispatch }}>{children}</CartContext.Provider>;\n}\n\n// custom hook: any component can call useCart()\nexport function useCart() {\n  const ctx = useContext(CartContext);\n  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');\n  return ctx;\n}\n", "App.jsx": "import { useCart } from './CartContext';\n\nconst PRODUCTS = [\n  { id: 1, name: 'Pen', price: 1.5 },\n  { id: 2, name: 'Notebook', price: 4 },\n  { id: 3, name: 'Backpack', price: 35 },\n];\n\nexport default function App() {\n  const { items, dispatch } = useCart();\n  const total = items.reduce((s, i) => s + i.price * i.qty, 0);\n  return (\n    <div className=\"app\">\n      <h1>Shop</h1>\n      {PRODUCTS.map(p => (\n        <div key={p.id} className=\"row\">\n          <span>{p.name} (${p.price.toFixed(2)})</span>\n          <button onClick={() => dispatch({ type: 'add', item: p })}>Add</button>\n        </div>\n      ))}\n      <h2>Cart</h2>\n      {items.length === 0 ? <p>Your cart is empty.</p> : items.map(i => (\n        <div key={i.id} className=\"row\">\n          <span>{i.name} x {i.qty}</span>\n          <button onClick={() => dispatch({ type: 'remove', id: i.id })}>Remove</button>\n        </div>\n      ))}\n      <p><strong>Total: ${total.toFixed(2)}</strong></p>\n      <button onClick={() => dispatch({ type: 'clear' })}>Clear</button>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n.row { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; }\n"}, "active": "CartContext.jsx"}, {"name": "Async data + error boundary", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n", "api.js": "// A pretend server: resolves after a delay, sometimes fails.\nconst USERS = [\n  { id: 1, name: 'Ada Lovelace' },\n  { id: 2, name: 'Alan Turing' },\n  { id: 3, name: 'Grace Hopper' },\n];\n\nexport function fetchUsers(shouldFail = false) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => shouldFail ? reject(new Error('Server unavailable')) : resolve(USERS), 800);\n  });\n}\n", "useAsync.js": "import { useState, useEffect } from 'react';\n\n// custom hook: runs an async function and tracks loading / error / data\nexport default function useAsync(fn, deps) {\n  const [state, setState] = useState({ loading: true, error: null, data: null });\n  useEffect(() => {\n    let cancelled = false;\n    setState({ loading: true, error: null, data: null });\n    fn().then(\n      data => { if (!cancelled) setState({ loading: false, error: null, data }); },\n      error => { if (!cancelled) setState({ loading: false, error, data: null }); }\n    );\n    return () => { cancelled = true; };\n  }, deps);\n  return state;\n}\n", "ErrorBoundary.jsx": "import { Component } from 'react';\n\nexport default class ErrorBoundary extends Component {\n  state = { error: null };\n  static getDerivedStateFromError(error) { return { error }; }\n  componentDidCatch(error, info) { console.error('Caught by ErrorBoundary:', error.message); }\n  render() {\n    if (this.state.error) return <p style={{ color: 'crimson' }}>Something broke: {this.state.error.message}</p>;\n    return this.props.children;\n  }\n}\n", "App.jsx": "import { useState } from 'react';\nimport useAsync from './useAsync';\nimport { fetchUsers } from './api';\nimport ErrorBoundary from './ErrorBoundary';\n\nfunction Users({ fail }) {\n  const { loading, error, data } = useAsync(() => fetchUsers(fail), [fail]);\n  if (loading) return <p>Loading...</p>;\n  if (error) return <p style={{ color: 'crimson' }}>Error: {error.message}</p>;\n  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;\n}\n\nfunction Boom() {\n  throw new Error('This component always crashes');\n}\n\nexport default function App() {\n  const [fail, setFail] = useState(false);\n  const [boom, setBoom] = useState(false);\n  return (\n    <div className=\"app\">\n      <h1>Users</h1>\n      <label><input type=\"checkbox\" checked={fail} onChange={e => setFail(e.target.checked)} /> make the request fail</label>\n      <Users fail={fail} />\n      <button onClick={() => setBoom(true)}>Crash a component</button>\n      <ErrorBoundary>{boom && <Boom />}</ErrorBoundary>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "useAsync.js"}, {"name": "Debug me (warnings)", "files": {"index.jsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n", "App.jsx": "import { useState } from 'react';\n\n// This app has mistakes. Run it, then look at the console (close the preview).\n// Fix them one by one and run again.\nexport default function App() {\n  const [name, setName] = useState();          // 1. undefined start makes the input \"uncontrolled\" first\n  const fruits = ['apple', 'banana', 'cherry'];\n\n  return (\n    <div className=\"app\">\n      <h1>Hello {name}</h1>\n      <input value={name} onChange={e => setName(e.target.value)} />\n      <ul>\n        {fruits.map(f => <li>{f}</li>)}          {/* 2. missing key */}\n      </ul>\n      <button onClick={() => console.log(fruits[5].toUpperCase())}>Click me (TypeError)</button>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "App.jsx"}, {"name": "TypeScript: typed props", "files": {"index.tsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')!).render(<App />);\n", "types.ts": "export type Level = 'info' | 'success' | 'danger';\n\nexport interface User {\n  id: number;\n  name: string;\n  role?: string;\n}\n", "Badge.tsx": "import type { Level } from './types';\n\ninterface BadgeProps {\n  level?: Level;\n  children: React.ReactNode;\n}\n\nconst colors: Record<Level, string> = { info: '#2563eb', success: '#16a34a', danger: '#dc2626' };\n\nexport default function Badge({ level = 'info', children }: BadgeProps) {\n  return <span style={{ background: colors[level], color: 'white', padding: '2px 8px', borderRadius: 999, fontSize: 12 }}>{children}</span>;\n}\n", "App.tsx": "import Badge from './Badge';\nimport type { User } from './types';\n\nconst users: User[] = [\n  { id: 1, name: 'Asha', role: 'admin' },\n  { id: 2, name: 'Ravi' },\n  { id: 3, name: 'Mei', role: 'editor' },\n];\n\nexport default function App() {\n  return (\n    <div className=\"app\">\n      <h1>TypeScript + React</h1>\n      <ul>\n        {users.map((u) => (\n          <li key={u.id}>\n            {u.name} <Badge level={u.role === 'admin' ? 'danger' : 'info'}>{u.role ?? 'guest'}</Badge>\n          </li>\n        ))}\n      </ul>\n      <p>Types are removed when the code runs.</p>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "Badge.tsx"}, {"name": "TypeScript: typed todo list", "files": {"index.tsx": "import { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './style.css';\n\ncreateRoot(document.getElementById('root')!).render(<App />);\n", "store.ts": "export interface Todo {\n  id: number;\n  text: string;\n  done: boolean;\n}\n\nexport type Action =\n  | { type: 'add'; text: string }\n  | { type: 'toggle'; id: number }\n  | { type: 'clear' };\n\nexport function reducer(state: Todo[], action: Action): Todo[] {\n  switch (action.type) {\n    case 'add':\n      return [...state, { id: Date.now(), text: action.text, done: false }];\n    case 'toggle':\n      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));\n    case 'clear':\n      return state.filter((t) => !t.done);\n  }\n}\n", "App.tsx": "import { useReducer, useState } from 'react';\nimport type { ChangeEvent, FormEvent } from 'react';\nimport { reducer } from './store';\nimport type { Todo } from './store';\n\nconst start: Todo[] = [{ id: 1, text: 'Learn TypeScript', done: false }];\n\nexport default function App() {\n  const [todos, dispatch] = useReducer(reducer, start);\n  const [text, setText] = useState<string>('');\n\n  const onChange = (e: ChangeEvent<HTMLInputElement>) => setText(e.target.value);\n  const onSubmit = (e: FormEvent) => {\n    e.preventDefault();\n    if (text.trim()) dispatch({ type: 'add', text: text.trim() });\n    setText('');\n  };\n\n  return (\n    <div className=\"app\">\n      <h1>Todos ({todos.filter((t) => !t.done).length} left)</h1>\n      <form onSubmit={onSubmit}>\n        <input value={text} onChange={onChange} placeholder=\"What needs doing?\" />\n        <button>Add</button>\n      </form>\n      <ul>\n        {todos.map((t) => (\n          <li key={t.id} onClick={() => dispatch({ type: 'toggle', id: t.id })} style={{ cursor: 'pointer', textDecoration: t.done ? 'line-through' : 'none' }}>\n            {t.text}\n          </li>\n        ))}\n      </ul>\n      <button onClick={() => dispatch({ type: 'clear' })}>Clear done</button>\n    </div>\n  );\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "App.tsx"}, {"name": "TypeScript without React (DOM)", "files": {"main.ts": "import { Counter } from './counter';\n\nconst root = document.getElementById('root') as HTMLElement;\nroot.innerHTML = '<div class=\"app\"><h1>Plain TypeScript</h1><p id=\"n\"></p><button id=\"up\">+1</button></div>';\n\nconst counter = new Counter(0);\nconst out = root.querySelector<HTMLElement>('#n')!;\nconst render = () => { out.textContent = 'Count: ' + counter.value; };\n\nroot.querySelector('#up')!.addEventListener('click', () => { counter.inc(); render(); console.log('count', counter.value); });\nrender();\n", "counter.ts": "export class Counter {\n  constructor(private count: number = 0) {}\n  inc(by: number = 1): void { this.count += by; }\n  get value(): number { return this.count; }\n}\n", "style.css": "body { font-family: system-ui, sans-serif; background: #f3f4f6; margin: 0; }\n.app { max-width: 420px; margin: 32px auto; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.12); }\nh1 { margin-top: 0; font-size: 22px; }\nbutton { font: inherit; padding: 6px 14px; border: 0; border-radius: 8px; background: #2563eb; color: white; cursor: pointer; }\nbutton:hover { background: #1d4ed8; }\ninput { font: inherit; padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 8px; }\n"}, "active": "main.ts"}];
const BOOT = "<script>(function(){ var grp=0,counts={},timers={}; function nm(o){try{var c=o.constructor;return c&&c.name||'Object'}catch(e){return 'Object'}} function ser(v,d,seen){ var t=typeof v; if(v===null)return{t:'null'}; if(t==='undefined')return{t:'undef'}; if(t==='string')return{t:'str',v:v.length>3000?v.slice(0,3000)+'\\u2026':v}; if(t==='number')return{t:'num',v:String(v)}; if(t==='bigint')return{t:'num',v:String(v)+'n'}; if(t==='boolean')return{t:'bool',v:String(v)}; if(t==='symbol')return{t:'sym',v:String(v)}; if(t==='function')return{t:'fn',v:v.name||'anonymous',src:String(v).slice(0,200)}; if(seen.indexOf(v)>=0)return{t:'circ'}; if(v instanceof Error)return{t:'err',v:String(v.stack||v).split('\\n').filter(function(l){return l.indexOf('blob:')<0}).join('\\n')}; if(typeof Node!=='undefined'&&v instanceof Node){var s=v.nodeName.toLowerCase();if(v.nodeType===1){s+=(v.id?'#'+v.id:'')+(typeof v.className==='string'&&v.className?'.'+v.className.trim().split(/\\s+/).join('.'):'')}return{t:'el',v:s}} if(v instanceof Date)return{t:'date',v:isNaN(v)?'Invalid Date':v.toISOString()}; if(v instanceof RegExp)return{t:'re',v:String(v)}; if(d>=4)return{t:'obj',cls:nm(v),props:[],more:true}; seen=seen.concat([v]); var r; if(Array.isArray(v)||(typeof v==='object'&&typeof v.length==='number'&&typeof v.item==='function')||ArrayBuffer.isView(v)){ var a=Array.prototype.slice.call(v,0,100); return{t:'arr',n:v.length,cls:nm(v),items:a.map(function(x){return ser(x,d+1,seen)})}; } if(v instanceof Map){var ps=[];var i=0;v.forEach(function(val,k){if(i++<100)ps.push([ser(k,d+1,seen),ser(val,d+1,seen)])});return{t:'map',n:v.size,items:ps}} if(v instanceof Set){var it=[];var j=0;v.forEach(function(x){if(j++<100)it.push(ser(x,d+1,seen))});return{t:'arr',n:v.size,cls:'Set',items:it}} if(v instanceof Promise)return{t:'obj',cls:'Promise',props:[],more:false}; var keys=[];try{keys=Object.keys(v)}catch(e){} var props=keys.slice(0,100).map(function(k){var x;try{x=v[k]}catch(e){x='[Getter error]'}return[k,ser(x,d+1,seen)]}); return{t:'obj',cls:nm(v),props:props,more:keys.length>100}; } function post(o){try{if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.postMessage(o);else parent.postMessage(o,'*')}catch(e){}} function send(k,args,extra){ var o={web:1,k:k,a:[],g:grp,ts:Date.now()}; try{o.a=Array.prototype.map.call(args,function(x){return ser(x,0,[])})}catch(e){o.a=[{t:'str',v:'[unserializable]'}]} if(extra)for(var z in extra)o[z]=extra[z]; post(o); } var map={log:'log',info:'info',warn:'warn',error:'error',debug:'log',dir:'log'}; Object.keys(map).forEach(function(k){var orig=console[k];console[k]=function(){send(map[k],arguments);try{orig&&orig.apply(console,arguments)}catch(e){}}}); console.table=function(d){send('table',[d])}; console.clear=function(){send('clear',[])}; console.group=console.groupCollapsed=function(){send('group',arguments.length?arguments:['group']);grp++}; console.groupEnd=function(){grp=Math.max(0,grp-1)}; console.assert=function(c){if(!c){var r=Array.prototype.slice.call(arguments,1);send('error',['Assertion failed:'].concat(r.length?r:[]))}}; console.count=function(l){l=l===undefined?'default':String(l);counts[l]=(counts[l]||0)+1;send('log',[l+': '+counts[l]])}; console.countReset=function(l){counts[l===undefined?'default':String(l)]=0}; console.time=function(l){timers[l===undefined?'default':String(l)]=performance.now()}; console.timeEnd=console.timeLog=function(l){l=l===undefined?'default':String(l);if(timers[l]!==undefined)send('log',[l+': '+(performance.now()-timers[l]).toFixed(2)+' ms'])}; console.trace=function(){send('log',['console.trace\\n'+String(new Error().stack).split('\\n').slice(2).join('\\n')])}; self.addEventListener('error',function(e){ var t=e.target; if(t&&t!==window&&t.tagName){send('error',['Failed to load <'+t.tagName.toLowerCase()+'> '+(t.src||t.href||'')]);return} send('error',[e.error||e.message],{line:e.lineno,col:e.colno,file:e.filename}); },true); self.addEventListener('unhandledrejection',function(e){var r=e.reason;send('error',[r instanceof Error?r:'Uncaught (in promise) '+r])}); if(typeof document!=='undefined')document.addEventListener('keydown',function(e){if(e.key==='Escape')post({web:1,k:'close'})}); function done(id,k,v){post({web:1,k:k,id:id,a:[ser(v,0,[])]})} self.addEventListener('message',function(e){ var d=e.data;if(!d||!d.web||d.eval==null)return; var r; try{ if(/\\bawait\\b/.test(d.eval))r=(0,eval)('(async()=>{return ('+d.eval+'\\n)})()');else try{r=(0,eval)('('+d.eval+'\\n)')}catch(x){if(x instanceof SyntaxError)r=(0,eval)(d.eval);else throw x} if(r&&typeof r.then==='function'){done(d.id,'result',r);r.then(function(v){done(d.id,'result',v)},function(x){done(d.id,'resulterr',x)})} else done(d.id,'result',r); }catch(x){done(d.id,'resulterr',x)} }); })();</script>";
const overlay = $('run-overlay'), cmd = $('cmd');
let frame = $('frame');
// each Run uses a fresh <iframe>, so a page that was hidden and reopened always lays out correctly
function freshFrame(){ const f = document.createElement('iframe'); f.id = 'frame'; f.title = 'Preview'; f.setAttribute('sandbox', frame.getAttribute('sandbox')); frame.replaceWith(f); frame = f; }
let alive = false;
const isAlive = () => alive, NOT_RUNNING = 'Nothing is running. Press Run first.';
function evalInPage(c, id){ frame.contentWindow.postMessage({web: 1, eval: c, id: id}, '*'); }
function setCmdState(){ cmd.placeholder = alive ? 'Type JavaScript and press Enter (runs inside your app: try React.version or document.body.innerHTML)' : 'Press Run first, then type JavaScript here'; }
let rows = [], seq = 0;
function clearConsole(){ out.textContent = ''; rows = []; count(); }
function count(){
  const n = {error: 0, warn: 0};
  rows.forEach(r => { if(r.lv === 'error') n.error++; else if(r.lv === 'warn') n.warn++; });
  $('cnt').textContent = (n.error ? n.error + ' error' + (n.error > 1 ? 's' : '') + ' ' : '') + (n.warn ? n.warn + ' warning' + (n.warn > 1 ? 's' : '') : '');
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
function short(s){
  switch(s.t){
    case 'str': return JSON.stringify(s.v.length > 40 ? s.v.slice(0, 40) + '\u2026' : s.v);
    case 'arr': return s.cls === 'Array' ? 'Array(' + s.n + ')' : s.cls + '(' + s.n + ')';
    case 'map': return 'Map(' + s.n + ')';
    case 'obj': return '{\u2026}';
    case 'fn': return '\u0192';
    case 'err': return s.v.split('\n')[0];
    case 'undef': return 'undefined'; case 'null': return 'null'; case 'circ': return '[Circular]';
    default: return s.v;
  }
}
function preview(s){
  if(s.t === 'arr'){ const p = s.items.slice(0, 6).map(short).join(', '); return (s.cls === 'Array' ? '' : s.cls) + '(' + s.n + ') [' + p + (s.n > 6 ? ', \u2026' : '') + ']'; }
  if(s.t === 'map') return 'Map(' + s.n + ') {' + s.items.slice(0, 4).map(p => short(p[0]) + ' => ' + short(p[1])).join(', ') + (s.n > 4 ? ', \u2026' : '') + '}';
  const p = s.props.slice(0, 5).map(q => q[0] + ': ' + short(q[1])).join(', ');
  return (s.cls && s.cls !== 'Object' ? s.cls + ' ' : '') + '{' + p + (s.props.length > 5 || s.more ? ', \u2026' : '') + '}';
}
function node(s, top){
  switch(s.t){
    case 'str': return top ? document.createTextNode(s.v) : el('span', 'cs', JSON.stringify(s.v));
    case 'num': return el('span', 'cn', s.v);
    case 'bool': return el('span', 'cb', s.v);
    case 'null': return el('span', 'cz', 'null');
    case 'undef': return el('span', 'cz', 'undefined');
    case 'sym': return el('span', 'ce', s.v);
    case 'circ': return el('span', 'cz', '[Circular]');
    case 'fn': { const e = el('span', 'cf', '\u0192 ' + s.v + '()'); e.title = s.src; return e; }
    case 'el': return el('span', 'ce', '<' + s.v + '>');
    case 'date': return el('span', 'ce', s.v);
    case 're': return el('span', 'cs', s.v);
    case 'err': {
      const ls = s.v.split('\n'); let k = 1; while(k < ls.length && !/^\s+at /.test(ls[k])) k++;
      const msg = ls.slice(0, k).join('\n'), st = ls.slice(k).join('\n');
      const b = el('span'); b.append(document.createTextNode(msg));
      if(st){ const t = el('span', 'tg', ' \u25b8 stack'); t.style.width = 'auto'; const d = el('div', 'kids cz', st); d.hidden = true; t.onclick = () => { d.hidden = !d.hidden; t.textContent = d.hidden ? ' \u25b8 stack' : ' \u25be stack'; }; b.append(t, d); }
      return b;
    }
  }
  const box = el('span'), tg = el('span', 'tg', '\u25b8'), head = el('span', '', preview(s));
  let kids = null;
  tg.onclick = head.onclick = () => {
    if(!kids){
      kids = el('div', 'kids');
      if(s.t === 'arr') s.items.forEach((x, i) => { const r = el('div'); r.append(el('span', 'ck', i + ': '), node(x)); kids.append(r); });
      else if(s.t === 'map') s.items.forEach(p => { const r = el('div'); r.append(node(p[0]), ' => ', node(p[1])); kids.append(r); });
      else { s.props.forEach(p => { const r = el('div'); r.append(el('span', 'ck', p[0] + ': '), node(p[1])); kids.append(r); }); if(!s.props.length) kids.append(el('div', 'cz', s.more ? '(too deep to show)' : '(empty)')); }
      box.append(kids);
    }
    kids.hidden = !kids.hidden; tg.textContent = kids.hidden ? '\u25b8' : '\u25be';
  };
  head.style.cursor = 'pointer'; box.append(tg, head); kids = null;
  tg.onclick();            // build + show once, then collapse so first click opens it
  kids.hidden = true; tg.textContent = '\u25b8';
  return box;
}
function table(s){
  const t = el('table'), head = el('tr');
  let list = [];
  if(s.t === 'arr') list = s.items.map((x, i) => [String(i), x]);
  else if(s.t === 'obj') list = s.props.map(p => [p[0], p[1]]);
  else if(s.t === 'map') list = s.items.map((p, i) => [short(p[0]), p[1]]);
  else return node(s);
  const cols = []; let prim = false;
  list.forEach(r => { const v = r[1]; if(v.t === 'obj') v.props.forEach(p => { if(!cols.includes(p[0])) cols.push(p[0]); }); else if(v.t === 'arr') v.items.forEach((_, i) => { if(!cols.includes(String(i))) cols.push(String(i)); }); else prim = true; });
  ['(index)'].concat(cols, prim ? ['Value'] : []).forEach(c => head.append(el('th', '', c)));
  t.append(head);
  list.forEach(r => {
    const tr = el('tr'), v = r[1];
    tr.append(el('td', '', r[0]));
    cols.forEach(c => {
      const td = el('td'); let x = null;
      if(v.t === 'obj'){ const p = v.props.find(q => q[0] === c); if(p) x = p[1]; }
      else if(v.t === 'arr') x = v.items[+c];
      if(x) td.append(node(x)); tr.append(td);
    });
    if(prim){ const td = el('td'); if(v.t !== 'obj' && v.t !== 'arr') td.append(node(v)); tr.append(td); }
    t.append(tr);
  });
  return t;
}
function plain(s){
  switch(s.t){
    case 'str': case 'num': case 'bool': case 'sym': case 'date': case 're': case 'err': return s.v;
    case 'fn': return s.v; case 'el': return '<' + s.v + '>';
    case 'null': return 'null'; case 'undef': return 'undefined';
    case 'arr': return s.items.map(plain).join(' ');
    case 'map': return s.items.map(p => plain(p[0]) + ' ' + plain(p[1])).join(' ');
    case 'obj': return (s.cls || '') + ' ' + s.props.map(p => p[0] + ' ' + plain(p[1])).join(' ');
  }
  return '';
}
function addRow(lv, kids, o){
  const r = el('div', 'r ' + ({error: 'e', warn: 'w', sys: 'm', in: 'in', rs: 'rs', rse: 'rse'}[lv] || ''));
  if(o.g) r.style.paddingLeft = (10 + o.g * 14) + 'px';
  if(o.src){ r.append(el('span', 'src', o.src)); }
  kids.forEach((k, i) => { if(i) r.append(' '); r.append(k); });
  const near = out.scrollHeight - out.scrollTop - out.clientHeight < 40;
  out.append(r);
  const row = {el: r, lv, text: (o.text || '').toLowerCase()};
  rows.push(row); applyFilter(row); count();
  if(near || lv === 'rs' || lv === 'rse' || lv === 'in') out.scrollTop = out.scrollHeight;
}
function applyFilter(row){
  const L = $('lvl').value, q = $('flt').value.toLowerCase();
  let ok = true;
  if(row.lv === 'sys' || row.lv === 'in' || row.lv === 'rs' || row.lv === 'rse') ok = true;
  else { if(L !== 'all' && row.lv !== L) ok = false; if(q && !row.text.includes(q)) ok = false; }
  row.el.hidden = !ok;
}

function fmt(args){
  // printf-style: %s %d %i %f %o %O %c in the first string
  const a = args.slice(), kids = [];
  if(a[0] && a[0].t === 'str' && /%[sdifoOc]/.test(a[0].v) && a.length > 1){
    let f = a.shift().v, txt = '';
    f = f.replace(/%([sdifoOc%])/g, (m, c) => {
      if(c === '%') return '%';
      if(!a.length) return m;
      const x = a.shift();
      if(c === 'c') return '';
      if(c === 'd' || c === 'i') return x.t === 'num' ? String(c === 'i' ? parseInt(x.v) : Number(x.v)) : 'NaN';
      if(c === 'f') return x.t === 'num' ? String(parseFloat(x.v)) : 'NaN';
      return plain(x);
    });
    kids.push(document.createTextNode(f));
  }
  a.forEach(x => kids.push(node(x, true)));
  return kids;
}
function where(d){
  if(d.line == null) return '';
  const f = d.file && d.file !== 'about:srcdoc' && !/^(blob|data|https?|file):/.test(d.file) ? d.file : '';
  const lm = f && window.LINEMAP && window.LINEMAP[f], ln = lm && lm[d.line - 1] ? lm[d.line - 1] : d.line;
  return f ? f + ':' + ln : 'line ' + ln;
}
// d is a message from the running page / worker; returns true when handled
function handleMsg(d){
  if(d.k === 'clear'){ clearConsole(); addRow('sys', [document.createTextNode('Console was cleared')], {}); return true; }
  const a = d.a || [], text = a.map(plain).join(' ');
  if(d.k === 'result' || d.k === 'resulterr'){
    addRow(d.k === 'result' ? 'rs' : 'rse', [el('span', 'cz', '\u2190 '), d.k === 'result' ? node(a[0]) : document.createTextNode(a[0].t === 'err' ? a[0].v.split('\n')[0] : plain(a[0]))], {text});
    return true;
  }
  if(d.k === 'table'){ addRow('log', [table(a[0])], {g: d.g, text}); return true; }
  if(d.k === 'group'){ const k = fmt(a); k.forEach((n, i) => { if(n.nodeType === 3) k[i] = (() => { const b = el('b'); b.textContent = n.textContent; return b; })(); }); addRow('log', k, {g: d.g, text}); return true; }
  if(['log', 'info', 'warn', 'error'].includes(d.k)){
    const lv = d.k;
    addRow(lv, fmt(a), {g: d.g, text, src: lv === 'error' ? where(d) : ''});
    return true;
  }
  return false;
}
const hist = []; let hi = 0;
cmd.addEventListener('keydown', e => {
  if(e.key === 'Enter' && cmd.value.trim()){
    const c = cmd.value; hist.push(c); hi = hist.length; cmd.value = '';
    addRow('in', [el('span', 'cz', '> '), document.createTextNode(c)], {});
    if(!isAlive()) addRow('sys', [document.createTextNode(NOT_RUNNING)], {});
    else evalInPage(c, ++seq);
  } else if(e.key === 'ArrowUp'){ if(hi > 0){ hi--; cmd.value = hist[hi]; e.preventDefault(); } }
  else if(e.key === 'ArrowDown'){ if(hi < hist.length - 1){ hi++; cmd.value = hist[hi]; } else { hi = hist.length; cmd.value = ''; } e.preventDefault(); }
  else if(e.key === 'Escape'){ cmd.blur(); }
  e.stopPropagation();
});
$('lvl').onchange = $('flt').oninput = () => rows.forEach(applyFilter);

// ---------- shared: highlighting, project files, tabs, zip ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (c, t) => `<span class="${c}">${esc(t)}</span>`;
const JSKW = new Set('const let var function return if else for while do switch case break continue new this class extends constructor super async await try catch finally throw typeof instanceof of in import export from default delete void yield static get set'.split(' '));
const TSKW = new Set('interface type enum namespace declare abstract readonly implements private public protected keyof infer is as satisfies override'.split(' '));
const JSGLOBALS = new Set(['document','window','console','Math','JSON','Object','Array','Promise','String','Number','Date','Map','Set','React','ReactDOM','process','module','exports','require','Buffer','URL','fetch','Error']);
const JSTOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b0[xX][0-9a-fA-F]+\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?\b)|(<\/?[A-Za-z][\w.:-]*|\/?>)|([A-Za-z_$][\w$]*)|([\s\S])/g;
function hlJS(src, jsx, ts){
  let h = '', m; JSTOK.lastIndex = 0;
  while((m = JSTOK.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-num', t);
    else if(m[4]){
      let tag = false;
      if(jsx){
        if(t[0] === '/' || t.startsWith('</')) tag = true;
        else if(t[0] === '<'){ const before = src.slice(Math.max(0, m.index - 40), m.index).replace(/\s+$/, ''); tag = before === '' || /[(,=:?&|!{}>;\[]$/.test(before) || /\b(return|default|case|yield|await)$/.test(before); }
      }
      if(tag){
        if(t === '>' || t === '/>') h += span('k-type', t);
        else { const mm = /^(<\/?)(.*)$/.exec(t); h += esc(mm[1]) + (mm[2] ? span(/^[A-Z]/.test(mm[2]) ? 'k-fn' : 'k-type', mm[2]) : ''); }
      } else { h += esc(t[0]); JSTOK.lastIndex = m.index + 1; }
    }
    else if(m[5]){
      if(JSKW.has(t) || ts && TSKW.has(t)) h += span('k-ctl', t);
      else if(ts && /^(string|number|boolean|any|unknown|never|void|object|symbol|bigint)$/.test(t)) h += span('k-type', t);
      else if(ts && /^[A-Z]/.test(t) && /^\s*[<{=]|^\s*$/.test(src.slice(JSTOK.lastIndex, JSTOK.lastIndex + 2)) && /(?:interface|type|enum|:|<|as|extends|implements)\s*$/.test(src.slice(Math.max(0, m.index - 14), m.index))) h += span('k-type', t);
      else if(/^(true|false|null|undefined|NaN|Infinity)$/.test(t) || JSGLOBALS.has(t)) h += span('k-const', t);
      else if(/^\s*\(/.test(src.slice(JSTOK.lastIndex, JSTOK.lastIndex + 40))) h += span('k-fn', t);
      else h += esc(t);
    } else h += esc(t);
  }
  return h;
}
function hlCSS(src){
  // property names are blue only inside {...}; outside, "a:hover" style selectors stay plain
  let h = '', m, depth = 0, i = 0;
  const re = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b|-?\b\d*\.?\d+(?:px|em|rem|%|vh|vw|vmin|vmax|s|ms|deg|fr|ch)?\b)|(-{0,2}[A-Za-z][\w-]*)|([\s\S])/g;
  while((m = re.exec(src)) !== null){
    const t = m[0];
    if(m[1]) h += span('k-com', t);
    else if(m[2]) h += span('k-str', t);
    else if(m[3]) h += span('k-pre', t);
    else if(m[4]) h += span('k-num', t);
    else if(m[5]){
      const after = src.slice(re.lastIndex, re.lastIndex + 40);
      if(depth > 0 && /^\s*:/.test(after) && !/^\s*::/.test(after)) h += span(t.startsWith('--') ? 'k-const' : 'k-type', t);
      else if(depth > 0 && /^\s*\(/.test(after)) h += span('k-fn', t);
      else if(depth === 0) h += span('k-fn', t);
      else h += esc(t);
    } else { if(t === '{') depth++; else if(t === '}') depth = Math.max(0, depth - 1); h += esc(t); }
  }
  return h;
}

const extOf = n => (/\.([A-Za-z0-9]+)$/.exec(n) || [])[1] ? /\.([A-Za-z0-9]+)$/.exec(n)[1].toLowerCase() : '';
const kindOf = n => { const e = extOf(n); return e === 'css' ? 'css' : e === 'jsx' ? 'jsx' : e === 'tsx' ? 'tsx' : e === 'ts' ? 'ts' : e === 'json' ? 'json' : 'js'; };
function highlight(src){ const k = kindOf(cur); return (k === 'css' ? hlCSS(src) : hlJS(src, k === 'jsx' || k === 'tsx' || CFG.jsxInJs && k === 'js', k === 'ts' || k === 'tsx')) + '\n '; }

// ---------- project state ----------
const proj = {files: {}, order: []};
let cur = '';
function persist(){ try { sessionStorage.setItem(CFG.key, JSON.stringify({files: proj.files, order: proj.order, cur: cur})); } catch(e){} }
function paint(){ if(cur) proj.files[cur] = code.value; hlc.innerHTML = highlight(code.value); syncScroll(); persist(); }
function syncScroll(){ hlc.style.transform = `translate(${-code.scrollLeft}px, ${-code.scrollTop}px)`; }
code.addEventListener('input', paint);
code.addEventListener('scroll', syncScroll);

// auto-close JSX tags: typing ">" after <Name ...>
code.addEventListener('input', e => {
  if(e.data !== '>' || !(/^tsx?$|^jsx$/.test(kindOf(cur)) && kindOf(cur) !== 'ts' || CFG.jsxInJs && kindOf(cur) === 'js')) return;
  const s = code.selectionStart, before = code.value.slice(0, s);
  const m = /<([A-Za-z][\w.]*)(?:\s[^<>]*?)?>$/.exec(before);
  if(!m || /\/>$/.test(before) || /=>$/.test(before)) return;
  const prev = code.value.slice(Math.max(0, s - m[0].length - 1), s - m[0].length);
  if(/[\w$)\]]/.test(prev)) return;              // "a<b>c": a comparison, not a tag
  if(code.value.slice(s).startsWith('</' + m[1])) return;
  code.setRangeText('</' + m[1] + '>', s, s, 'start'); paint();
});
code.addEventListener('keydown', e => {
  if(e.key === 'Tab' && !e.defaultPrevented){ e.preventDefault(); code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end'); paint(); }
  else if(e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); run(); }
  else if(e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.defaultPrevented){
    const s = code.selectionStart, v = code.value, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
    let ind = /^[ \t]*/.exec(line)[0];
    const next = v.slice(s, s + 2);
    const jsx = kindOf(cur) === 'jsx' || kindOf(cur) === 'tsx';
    if(jsx && /<(?![\/!])[A-Za-z][^<>]*[^\/]>$/.test(line) && next === '</'){
      e.preventDefault(); code.setRangeText('\n' + ind + '  \n' + ind, s, code.selectionEnd, 'end'); code.selectionStart = code.selectionEnd = s + 1 + ind.length + 2; paint(); return;
    }
    if(/[{(\[]\s*$/.test(line) || (jsx && /<(?![\/!])[A-Za-z][^<>]*[^\/=]>$/.test(line))) ind += '  ';
    e.preventDefault(); code.setRangeText('\n' + ind, s, code.selectionEnd, 'end'); paint();
  }
});

// ---------- tabs ----------
const tabsEl = $('tabs');
function renderTabs(){
  tabsEl.textContent = '';
  proj.order.forEach(n => {
    const b = document.createElement('button');
    b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = n; b.title = n;
    b.setAttribute('aria-selected', String(n === cur)); b.dataset.n = n;
    b.onclick = () => { show(n); code.focus(); };
    tabsEl.appendChild(b);
  });
  const a = tabsEl.querySelector('[aria-selected=true]'); if(a && a.scrollIntoView) a.scrollIntoView({block: 'nearest', inline: 'nearest'});
}
function show(n, keep){
  if(cur && !keep && cur in proj.files) proj.files[cur] = code.value;
  cur = n;
  Object.assign(window.EPLANG, CFG.lang[kindOf(n)] || CFG.lang.js);
  code.value = proj.files[n] || ''; code.scrollTop = code.scrollLeft = 0; paint(); renderTabs();
}
function setProject(files, active){
  cur = '';
  proj.files = {}; proj.order = [];
  Object.keys(files).forEach(k => { proj.files[k] = files[k]; proj.order.push(k); });
  show(active && active in proj.files ? active : proj.order[0], true);
}
function goto(file, line, col){
  if(file in proj.files){ show(file); code.focus(); const L = code.value.split('\n'); let p = 0; for(let i = 0; i < Math.min(line - 1, L.length - 1); i++) p += L[i].length + 1; p += Math.min(col ? col - 1 : 0, (L[line - 1] || '').length); code.setSelectionRange(p, p); const lh = parseFloat(getComputedStyle(code).lineHeight) || 20; code.scrollTop = Math.max(0, (line - 4) * lh); syncScroll(); }
}
const validName = n => /^[A-Za-z0-9_\-][A-Za-z0-9_\-.\/]*\.(?:tsx|ts|jsx|js|css|json)$/i.test(n) && !/\.\.|\/\/|\/$/.test(n);
function template(n){
  const base = n.split('/').pop().replace(/\.[^.]+$/, ''), k = kindOf(n);
  return CFG.template(n, base, k);
}

function dlg(opt){
  const ov = document.getElementById('dlg'), t = document.getElementById('dlg-t'), inp = document.getElementById('dlg-i'),
        err = document.getElementById('dlg-e'), ok = document.getElementById('dlg-ok'), no = document.getElementById('dlg-no'), msg = document.getElementById('dlg-m');
  t.textContent = opt.title; msg.textContent = opt.message || ''; msg.hidden = !opt.message;
  inp.hidden = !opt.input; inp.value = opt.value || ''; err.textContent = ''; ok.textContent = opt.ok || 'OK'; ok.className = opt.danger ? 'danger' : 'pri';
  no.hidden = !!opt.noCancel;
  ov.classList.add('on');
  const back = document.activeElement;
  function close(){ ov.classList.remove('on'); ok.onclick = no.onclick = ov.onclick = null; document.removeEventListener('keydown', onKey, true); if(back && back.focus) back.focus({preventScroll:true}); }
  function submit(){
    const v = inp.value.trim();
    if(opt.input){ const e = opt.check ? opt.check(v) : ''; if(e){ err.textContent = e; inp.focus(); return; } }
    close(); if(opt.done) opt.done(v);
  }
  ok.onclick = submit; no.onclick = close;
  ov.onclick = e => { if(e.target === ov) close(); };
  function onKey(e){ if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(); } else if(e.key === 'Enter' && e.target !== no){ e.preventDefault(); e.stopPropagation(); submit(); } }
  document.addEventListener('keydown', onKey, true);
  setTimeout(() => {
    if(opt.input){ inp.focus(); const dot = inp.value.lastIndexOf('.'), sl = inp.value.lastIndexOf('/') + 1; inp.setSelectionRange(opt.value ? sl : 0, opt.value && dot > sl ? dot : inp.value.length); } else ok.focus();
  }, 30);
}
const NAME_HELP = 'Use letters, digits, - _ . and / in the name, and end it with ' + CFG.exts.map(x => '.' + x).join(', ') + '.';
function nameError(n, old){
  if(!n) return 'Type a file name.';
  if(!validName(n)) return NAME_HELP;
  if(n !== old && n in proj.files) return n + ' already exists.';
  return '';
}

function newFile(){
  dlg({title:'New file', message:'Name the file. A folder is fine, for example src/utils.ts.', input:true, value:CFG.newDefault, ok:'Create', check:n => nameError(n),
    done:n => { proj.files[n] = template(n); proj.order.push(n); show(n); code.focus(); }});
}
function renameFile(){
  const o = cur;
  dlg({title:'Rename file', message:'Imports and links to ' + o + ' in your other files are updated too.', input:true, value:o, ok:'Rename', check:n => n === o ? '' : nameError(n, o), done:n => { if(n !== o) doRename(o, n); }});
}
function deleteFile(){
  if(proj.order.length < 2){ dlg({title:'Cannot delete', message:'A project needs at least one file.', ok:'OK', noCancel:true}); return; }
  const f = cur;
  dlg({title:'Delete file', message:'Delete ' + f + '? This cannot be undone.', ok:'Delete', danger:true, done:() => {
    const i = proj.order.indexOf(f); proj.order.splice(i, 1); delete proj.files[f];
    const n = proj.order[Math.min(i, proj.order.length - 1)]; cur = ''; show(n, true); }});
}
// ---- rename: rewrite relative imports ('./Card'), CSS imports and (HTML sites) href/src references
const dirOf = p => p.split('/').slice(0, -1).join('/');
function normPath(p){ const out = []; p.split('/').forEach(s => { if(!s || s === '.') return; if(s === '..') out.pop(); else out.push(s); }); return out.join('/'); }
function relPath(fromDir, to){ const a = fromDir ? fromDir.split('/') : [], b = to.split('/'); while(a.length && b.length > 1 && a[0] === b[0]){ a.shift(); b.shift(); } return (a.length ? a.map(() => '..').join('/') + '/' : './') + b.join('/'); }
function updateRefs(o, n){
  let changed = 0;
  const stripExt = p => p.replace(/\.[^./]+$/, ''), isIdx = p => /^index\.[^.]+$/.test(p.split('/').pop());
  const reLit = /(['"`])(\.{1,2}\/[^'"`\n]*)\1/g;
  proj.order.forEach(f => {
    if(!/\.(?:[jt]sx?|mjs|css)$/i.test(f)) return;
    const oldF = f === n ? o : f, oldDir = dirOf(oldF), newDir = dirOf(f);
    proj.files[f] = proj.files[f].replace(reLit, (all, q, lit) => {
      const p = normPath((oldDir ? oldDir + '/' : '') + lit);
      let target = p, hit = false;
      if(p === o){ target = n; hit = true; }
      else if(stripExt(o) === p){ target = stripExt(n); hit = true; }
      else if(isIdx(o) && dirOf(o) === p){ target = isIdx(n) ? dirOf(n) : stripExt(n); hit = true; }
      if(!hit && oldDir === newDir) return all;
      let r = target === '' ? '.' : relPath(newDir, target);
      if(/\/$/.test(lit) && !/\/$/.test(r)) r += '/';
      if(r === lit) return all;
      if(hit) changed++;
      return q + r + q;
    });
  });
  if(CFG.htmlRefs){
    const re = new RegExp('(?<![\\w.\\-])' + o.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '(?![\\w\\-])', 'g');
    proj.order.forEach(f => { if(f === n || !/\.html?$/i.test(f)) return; proj.files[f] = proj.files[f].replace(re, () => { changed++; return n; }); });
  }
  return changed;
}
function doRename(o, n){
  proj.files[o] = code.value;
  const i = proj.order.indexOf(o); proj.order[i] = n; proj.files[n] = proj.files[o]; delete proj.files[o];
  const changed = updateRefs(o, n);
  cur = n; show(n, true);
  addRow('sys', [document.createTextNode('Renamed ' + o + ' to ' + n + '. ' + (changed ? 'Updated ' + changed + ' reference' + (changed > 1 ? 's' : '') + ' in your files.' : 'Nothing else referred to it.'))], {});
}
$('newf').onclick = newFile; $('renf').onclick = renameFile; $('delf').onclick = deleteFile;

// ---------- open / download / zip ----------
function download(name, data, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: type || 'text/plain'})); a.download = name.split('/').pop();
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const CRC = (() => { const t = []; for(let n = 0; n < 256; n++){ let c = n; for(let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b){ let c = 0xFFFFFFFF; for(let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(files){   // "stored" (uncompressed) zip
  const enc = new TextEncoder(), parts = [], cd = []; let off = 0;
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  for(const name in files){
    const nb = enc.encode(name), db = enc.encode(files[name]), crc = crc32(db);
    const head = new Uint8Array([0x50, 0x4b, 3, 4, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0]);
    parts.push(head, nb, db);
    cd.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...u32(off)]), nb);
    off += head.length + nb.length + db.length;
  }
  let cdl = 0; cd.forEach(x => cdl += x.length);
  const n = Object.keys(files).length;
  return new Blob([...parts, ...cd, new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(n), ...u16(n), ...u32(cdl), ...u32(off), 0, 0])], {type: 'application/zip'});
}
$('dl-c').onclick = () => { proj.files[cur] = code.value; download(cur, proj.files[cur]); };
$('dl-all').onclick = () => { proj.files[cur] = code.value; download(CFG.zipName, zip(proj.files), 'application/zip'); };
$('open').onchange = async e => {
  for(const f of e.target.files){
    const n = f.name;
    if(!validName(n)){ addRow('warn', [document.createTextNode('Cannot open ' + n + ': only ' + CFG.exts.map(x => '.' + x).join(' ') + ' files are supported.')], {}); continue; }
    proj.files[cur] = code.value;
    if(!(n in proj.files)) proj.order.push(n);
    proj.files[n] = await f.text(); show(n, true);
  }
  e.target.value = '';
};

// ---------- TypeScript / JSX -> CommonJS-style code, with a line map back to your source ----------
window.LINEMAP = {};
function vlqDecode(s){ const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', out = []; let v = 0, sh = 0; for(const ch of s){ const d = A.indexOf(ch); v += (d & 31) << sh; if(d & 32) sh += 5; else { out.push(v & 1 ? -(v >> 1) : v >> 1); v = sh = 0; } } return out; }
function lineMapFrom(mapText){
  const rows = JSON.parse(mapText).mappings.split(';'), out = []; let src = 0, last = 1;
  for(const row of rows){ let first = null; if(row) for(const seg of row.split(',')){ const f = vlqDecode(seg); if(f.length >= 4){ src += f[2]; if(first === null) first = src + 1; } } if(first !== null) last = first; out.push(last); }
  return out;
}
function compileSource(src, n){
  const k = kindOf(n); let code = src, lines = null;
  const jsx = k === 'jsx' || k === 'tsx' || (CFG.jsxInJs && k === 'js');
  if(k === 'ts' || k === 'tsx'){
    if(!window.__TS) throw {isTX: true, name: 'Error', message: 'The TypeScript compiler (ts.js) did not load. Keep ts.js next to index.html.', line: 1, column: 1};
    const r = window.__TS.compile(src, n, k === 'tsx');
    if(r.diags.length){ const d = r.diags[0]; throw {isTX: true, name: 'SyntaxError', message: d.message, line: d.line, column: d.column}; }
    code = r.code; lines = lineMapFrom(r.map);
  }
  let out;
  try { out = TX.transform(code, {file: n, jsx: jsx}).code; }
  catch(e){ if(e && e.isTX && lines && e.line) e.line = lines[e.line - 1] || e.line; throw e; }
  window.LINEMAP[n] = lines;
  return out;
}


// ---------- start-up: pending project from the docs, saved project, or the first example ----------
for(const e of EX){ const o = document.createElement('option'); o.textContent = e.name; $('ex').appendChild(o); }
$('ex').onchange = () => { const e = EX[$('ex').selectedIndex]; setProject(e.files, e.active); clearConsole(); };
(function(){
  let start = null;
  try {
    const pend = sessionStorage.getItem(CFG.pending);
    if(pend){ sessionStorage.removeItem(CFG.pending); start = JSON.parse(pend); $('ex').selectedIndex = -1; }
    else { const s = sessionStorage.getItem(CFG.key); if(s){ const o = JSON.parse(s); start = {files: o.files, active: o.cur}; const keys = Object.keys(o.files); if(o.order) start.files = o.order.reduce((a, k) => (a[k] = o.files[k], a), {}); } }
  } catch(e){}
  if(!start || !start.files || !Object.keys(start.files).length) start = EX[0];
  setProject(start.files, start.active);
})();

// ---------- compile ----------
function pickEntry(){ for(const n of ['index.tsx', 'index.jsx', 'index.ts', 'index.js', 'main.tsx', 'main.jsx', 'main.ts', 'main.js', 'src/index.tsx', 'src/index.jsx', 'src/index.js', 'src/main.tsx', 'src/main.jsx']) if(n in proj.files) return n; return proj.order.find(n => /\.[jt]sx?$/.test(n)); }
function reportError(e, file, src){
  const line = e.line || 1, col = e.column || 1;
  addRow('error', [document.createTextNode((e.name || 'Error') + ': ' + e.message)], {text: e.message, src: file + ':' + line + ':' + col});
  if(src) addRow('error', [(() => { const p = el('div'); p.style.whiteSpace = 'pre'; p.textContent = TX.frame(src, line, col); return p; })()], {text: ''});
  goto(file, line, col);
}
function compileAll(){
  proj.files[cur] = code.value;
  const res = {code: {}, json: {}, css: '', cssFiles: []};
  for(const n of proj.order){
    const src = proj.files[n], k = kindOf(n);
    if(k === 'css'){ res.css += '/* ' + n + ' */\n' + src + '\n'; res.cssFiles.push(n); }
    else if(k === 'json'){ try { JSON.parse(src); res.json[n] = src; } catch(e){ const m = /position (\d+)/.exec(e.message); let line = 1; if(m) line = src.slice(0, +m[1]).split('\n').length; reportError({name: 'SyntaxError', message: 'Invalid JSON: ' + e.message, line: line, column: 1}, n, src); return null; } }
    else {
      try { res.code[n] = compileSource(src, n); }
      catch(e){ if(e.isTX){ reportError(e, n, src); return null; } throw e; }
    }
  }
  return res;
}
// This function's source is copied into the preview page: it is the tiny module loader that runs your compiled files.
function __rxRuntime(D){
  var CODE = D.code, JSONS = D.json, CSS = D.cssFiles, cache = {};
  var BUILTIN = {'react': window.React, 'react-dom': window.ReactDOM, 'react-dom/client': window.ReactDOMClient, 'react/jsx-runtime': window.ReactJSX, 'react/jsx-dev-runtime': window.ReactJSX};
  function interop(m){ return m && m.__esModule ? m : (m !== null && (typeof m === 'object' || typeof m === 'function') ? Object.assign(Object.create(null), {default: m}, m) : {default: m}); }
  function norm(p){ var parts = []; p.split('/').forEach(function(s){ if(!s || s === '.') return; if(s === '..') parts.pop(); else parts.push(s); }); return parts.join('/'); }
  function resolve(from, r){
    var dir = from.split('/').slice(0, -1).join('/'), base = norm((dir ? dir + '/' : '') + r);
    var c = [base, base + '.tsx', base + '.ts', base + '.jsx', base + '.js', base + '.json', base + '/index.tsx', base + '/index.ts', base + '/index.jsx', base + '/index.js'];
    for(var i = 0; i < c.length; i++) if(c[i] in CODE || c[i] in JSONS || CSS.indexOf(c[i]) >= 0) return c[i];
    return null;
  }
  function req(from, r){
    if(r in BUILTIN) return BUILTIN[r];
    if(r[0] === '.' || r[0] === '/'){
      var f = resolve(from, r);
      if(!f) throw new Error("Cannot find module '" + r + "' imported from " + from + ". Files: " + Object.keys(CODE).concat(Object.keys(JSONS), CSS).join(', '));
      if(CSS.indexOf(f) >= 0) return {};
      return load(f);
    }
    throw new Error("Cannot find module '" + r + "'. Only 'react', 'react-dom' and your own files can be imported here (there is no npm).");
  }
  function load(name){
    if(cache[name]) return cache[name].exports;
    var m = {exports: {}}; cache[name] = m;
    if(name in JSONS){ m.exports = JSON.parse(JSONS[name]); return m.exports; }
    var fn = (0, eval)('(function(exports, require, module, __filename, __dirname, __interop, __import){' + CODE[name] + '\n})\n//# sourceURL=' + name);
    fn.call(m.exports, m.exports, function(r){ return req(name, r); }, m, name, '', interop, function(r){ return Promise.resolve().then(function(){ return req(name, r); }); });
    return m.exports;
  }
  window.__require = function(n){ return req(D.entry, n.indexOf('.') === 0 ? n : n); };
  window.addEventListener('error', function(e){
    var b = document.getElementById('__rx_err');
    if(!b){ b = document.createElement('div'); b.id = '__rx_err'; b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#7f1d1d;color:#fff;font:13px/1.4 ui-monospace,Menlo,Consolas,monospace;padding:8px 12px;white-space:pre-wrap;max-height:40vh;overflow:auto;cursor:pointer'; b.title = 'Click to dismiss'; b.onclick = function(){ b.remove(); }; document.body.appendChild(b); }
    b.textContent = 'Error: ' + e.message + '\n(close this preview to see the details in the console)';
  });
  
  function report(err){
    var file = '', line, col, st = String(err && err.stack || '');
    outer: for(var ln of st.split('\n')) for(var k in CODE){ var i = ln.indexOf(k + ':'); if(i >= 0){ var m = /^(\d+):(\d+)/.exec(ln.slice(i + k.length + 1)); if(m){ file = k; line = +m[1]; col = +m[2]; break outer; } } }
    window.dispatchEvent(new ErrorEvent('error', {message: err && err.message || String(err), error: err, filename: file || undefined, lineno: line, colno: col}));
  }
  try { load(D.entry); } catch(err){ report(err); }
}
function buildDoc(c, entry){
  const data = JSON.stringify({code: c.code, json: c.json, cssFiles: c.cssFiles, entry: entry}).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const css = c.css.replace(/<\/style/gi, '<\\/style');
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + BOOT +
    '<style>body{margin:0;font-family:system-ui,sans-serif}</style><style>\n' + css + '</style></head><body><div id="root"></div>' +
    '<script>' + window.__REACT_SRC + '<\/script><script>(' + __rxRuntime.toString() + ')(' + data + ')<\/script></body></html>';
}

// ---------- run / close / stop ----------
function run(){
  if(!$('keep').checked) clearConsole();
  const c = compileAll(); if(!c) return;
  const entry = pickEntry();
  if(!entry){ addRow('error', [document.createTextNode('No entry file. Add index.tsx (or index.jsx) that calls createRoot(...).render(<App />).')], {}); return; }
  addRow('sys', [document.createTextNode('--- run at ' + new Date().toLocaleTimeString() + ' (entry: ' + entry + ') ---')], {});
  freshFrame(); overlay.classList.add('on');
  frame.srcdoc = buildDoc(c, entry);
  alive = true; setCmdState();
  frame.focus();
}
function closeRun(){ overlay.classList.remove('on'); try { code.focus({preventScroll: true}); } catch(e){} }     // the app keeps running so you can inspect it from the console
function stopPage(){ frame.srcdoc = ''; alive = false; overlay.classList.remove('on'); setCmdState(); }
$('run').onclick = run;
$('close-run').onclick = closeRun;
$('stop').onclick = () => { if(alive) addRow('sys', [document.createTextNode('--- app stopped ---')], {}); stopPage(); };
$('clear').onclick = clearConsole;
document.addEventListener('keydown', e => { if(e.key === 'Escape' && overlay.classList.contains('on')) closeRun(); });
window.addEventListener('message', e => {
  const d = e.data;
  if(!d || !d.web || e.source !== frame.contentWindow) return;
  if(d.k === 'close'){ closeRun(); return; }
  handleMsg(d);
});
setCmdState();
