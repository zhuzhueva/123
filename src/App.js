import React from 'react';
import { FaReact } from 'react-icons/fa';
import FormikForm from './fromikForm';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 32 }}>
        <FaReact style={{ color: '#61DAFB' }} />
        React Formik 範例
      </h1>
      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />
      {/* 使用元件 */}
      <FormikForm />
    </div>
  );
}

export default App;