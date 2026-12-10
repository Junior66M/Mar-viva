import React from 'react';
import Header from './Header';
import Footer from './Footer';
import BotAsistente from './bot_asistente';

function Layout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
      <BotAsistente />
    </div>
  );
}

export default Layout;
