'use client';

import styles from './page.module.css';

const Home = () => {
  const navItems = [
    { icon: '📊', label: '仪表盘' },
    { icon: '👥', label: '角色卡片' },
    { icon: '📦', label: '内容管理' },
    { icon: '📈', label: '数据统计' },
    { icon: '⚙️', label: '系统设置' },
  ];

  return (
    <div className={styles.container}>
      {/* 左侧导航栏 */}
      <nav className={styles.sidebar}>
        <div className={styles.logo}>
          <h2>Admin Panel</h2>
        </div>
        <div className={styles.navItems}>
          {navItems.map((item, index) => (
            <div key={index} className={styles.navItem}>
              <span>{item.icon} {item.label}</span>
            </div>
          ))}
        </div>
      </nav>
      
      {/* 右侧内容区域 */}
      <div className={styles.content}>
        <div className={styles.header}>
          <h1>欢迎使用管理系统</h1>
        </div>
        <div className={styles.mainContent}>
          {/* 这里可以放置具体的内容 */}
        </div>
      </div>
    </div>
  );
};

export default Home;
