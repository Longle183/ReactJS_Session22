import React from 'react';
import { Alert } from 'antd';

const App: React.FC = () => (
  <>
    <Alert message="Thêm tài khoản thành công" type="success" />
    <br />
    <Alert message="Thêm tài khoản thất bại" type="warning" />
    <br />
    <Alert message="Tên không được để trống" type="error" />
  </>
);

export default App;