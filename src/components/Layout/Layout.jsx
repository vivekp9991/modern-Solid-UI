import { onMount, onCleanup } from 'solid-js';
import Sidebar from './Sidebar';

const Layout = (props) => {
  let sidebarRef;
  let overlayRef;

  const handleResize = () => {
    if (window.innerWidth > 1024) {
      // Close mobile sidebar on desktop
      sidebarRef?.classList.remove('mobile-open');
      overlayRef?.classList.remove('active');
    }
  };

  const handleClickOutside = (e) => {
    if (window.innerWidth <= 1024 && 
        sidebarRef && !sidebarRef.contains(e.target) && 
        !e.target.classList.contains('sidebar-toggle')) {
      sidebarRef.classList.remove('mobile-open');
      overlayRef?.classList.remove('active');
    }
  };

  onMount(() => {
    window.addEventListener('resize', handleResize);
    document.addEventListener('click', handleClickOutside);
  });

  onCleanup(() => {
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('click', handleClickOutside);
  });

  return (
    <div class="app-layout">
      <Sidebar 
        currentPage={props.currentPage}
        onPageChange={props.onPageChange}
        ref={sidebarRef}
      />
      
      <main class="main-area">
        <div class="container">
          {props.children}
        </div>
      </main>
      
      <div 
        id="overlay" 
        class="mobile-overlay"
        ref={overlayRef}
      />
    </div>
  );
};

export default Layout;