import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import App from '../App';
import React, { useEffect, useState } from 'react';

describe('Navbar Scroll Highlight Logic', () => {
  let addEventListenerSpy: ReturnType<typeof vi.spyOn>;
  let removeEventListenerSpy: ReturnType<typeof vi.spyOn>;
  let originalScrollY: number;

  beforeEach(() => {
    // Save original scrollY
    originalScrollY = window.scrollY;

    // Mock document.getElementById to return dummy elements with dimensions
    vi.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      const sections = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];
      if (sections.includes(id)) {
        const index = sections.indexOf(id);
        const el = document.createElement('div');
        el.id = id;
        // Mock offsetTop and offsetHeight
        Object.defineProperty(el, 'offsetTop', { value: index * 1000 });
        Object.defineProperty(el, 'offsetHeight', { value: 1000 });
        // Mock scrollIntoView to avoid errors
        el.scrollIntoView = vi.fn();
        return el;
      }
      return null;
    });

    addEventListenerSpy = vi.spyOn(window, 'addEventListener');
    removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', { value: originalScrollY, writable: true });
  });

  it('测试 1：滚动到 "about" 区域时，activeSection 应更新为 "about"', () => {
    render(<App />);
    
    // about section starts at offsetTop 1000. 
    // The code uses: scrollPos = window.scrollY + 150.
    // So if window.scrollY = 900, scrollPos = 1050, which is >= 1000 and < 2000.
    Object.defineProperty(window, 'scrollY', { value: 900, writable: true });
    fireEvent.scroll(window);
    
    // Check if the "about" button has the active class (text-aqua-400)
    // The desktop menu renders a button for 'about'
    const aboutBtn = screen.getAllByRole('button', { name: /about/i }).find(
      (btn: HTMLElement) => btn.className.includes('text-aqua-400') || btn.className.includes('text-slate-400')
    );
    expect(aboutBtn).toBeDefined();
    expect(aboutBtn?.className).toContain('text-aqua-400');
  });

  it('测试 2：滚动到 "services" 区域时，activeSection 应更新为 "services"', () => {
    render(<App />);
    
    // services section starts at offsetTop 2000.
    // scrollPos = window.scrollY + 150.
    // If window.scrollY = 1900, scrollPos = 2050, which is >= 2000 and < 3000.
    Object.defineProperty(window, 'scrollY', { value: 1900, writable: true });
    fireEvent.scroll(window);
    
    const servicesBtn = screen.getAllByRole('button', { name: /services/i }).find(
      (btn: HTMLElement) => btn.className.includes('text-aqua-400') || btn.className.includes('text-slate-400')
    );
    expect(servicesBtn).toBeDefined();
    expect(servicesBtn?.className).toContain('text-aqua-400');
  });

  it('测试 3：组件卸载时，滚动事件监听器应被正确移除（无内存泄漏）', () => {
    const { unmount } = render(<App />);
    
    // Verify that scroll listener was added
    expect(addEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    
    // Get the exact handler passed to addEventListener
    const scrollCall = addEventListenerSpy.mock.calls.find((call: any[]) => call[0] === 'scroll');
    const scrollHandler = scrollCall?.[1];
    
    unmount();
    
    // Verify that removeEventListener was called with the exact same handler
    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', scrollHandler);
  });

  it('测试 4：使用 IntersectionObserver 重构后的版本，验证回调触发逻辑', () => {
    // 模拟 IntersectionObserver 重构后的组件，验证回调是否正确触发 activeSection 更新
    let observerCallback: IntersectionObserverCallback | null = null;
    
    const mockObserve = vi.fn();
    const mockDisconnect = vi.fn();
    
    // Mock IntersectionObserver
    const MockObserver = vi.fn((callback: IntersectionObserverCallback) => {
      observerCallback = callback;
      return {
        observe: mockObserve,
        disconnect: mockDisconnect,
        unobserve: vi.fn(),
      };
    });
    
    vi.stubGlobal('IntersectionObserver', MockObserver);

    const RefactoredNavbar = () => {
      const [active, setActive] = useState('home');
      
      useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          });
        }, { threshold: 0.5 });
        
        ['home', 'about', 'services'].forEach(id => {
          const el = document.getElementById(id);
          if (el) observer.observe(el);
        });
        
        return () => observer.disconnect();
      }, []);
      
      return (
        <nav>
          {['home', 'about', 'services'].map(id => (
            <button
              key={id}
              className={active === id ? 'active' : 'inactive'}
            >
              {id}
            </button>
          ))}
        </nav>
      );
    };

    render(<RefactoredNavbar />);
    
    // Initially "home" is active
    expect(screen.getByText('home').className).toBe('active');
    expect(screen.getByText('about').className).toBe('inactive');
    
    // Trigger intersection observer callback simulating "about" becoming intersecting
    if (observerCallback) {
      const entries = [
        { isIntersecting: true, target: { id: 'about' } as Element } as IntersectionObserverEntry
      ];
      // TypeScript requires a second argument for IntersectionObserver instance
      (observerCallback as IntersectionObserverCallback)(entries, {} as IntersectionObserver);
    }
    
    // "about" should now be active
    expect(screen.getByText('home').className).toBe('inactive');
    expect(screen.getByText('about').className).toBe('active');
  });
});
