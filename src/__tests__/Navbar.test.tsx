import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import React, { useState, useEffect } from 'react';

const sections = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];

interface NavbarProps {
  onActiveSectionChange?: (section: string) => void;
}

const NavbarWithScrollHighlight: React.FC<NavbarProps> = ({ onActiveSectionChange }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      sections.forEach(section => {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(section);
          onActiveSectionChange?.(section);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onActiveSectionChange]);

  return (
    <nav data-testid="navbar">
      {sections.map(section => (
        <button
          key={section}
          data-testid={`nav-${section}`}
          className={activeSection === section ? 'active' : ''}
        >
          {section}
        </button>
      ))}
    </nav>
  );
};

interface NavbarWithIntersectionObserverProps {
  onActiveSectionChange?: (section: string) => void;
}

const NavbarWithIntersectionObserver: React.FC<NavbarWithIntersectionObserverProps> = ({ onActiveSectionChange }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const section = entry.target.id;
            setActiveSection(section);
            onActiveSectionChange?.(section);
          }
        });
      },
      { rootMargin: '-150px 0px -50% 0px' }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onActiveSectionChange]);

  return (
    <nav data-testid="navbar-io">
      {sections.map(section => (
        <button
          key={section}
          data-testid={`nav-io-${section}`}
          className={activeSection === section ? 'active' : ''}
        >
          {section}
        </button>
      ))}
    </nav>
  );
};

const createMockElement = (id: string, offsetTop: number, offsetHeight: number): HTMLElement => {
  const el = document.createElement('div');
  el.id = id;
  el.offsetTop = offsetTop;
  el.offsetHeight = offsetHeight;
  return el;
};

describe('Navbar Scroll Highlight - Original Implementation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.getElementById = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('测试1: 滚动到 "about" 区域时，activeSection 应更新为 "about"', () => {
    const aboutElement = createMockElement('about', 500, 400);
    const homeElement = createMockElement('home', 0, 500);

    (document.getElementById as ReturnType<typeof vi.fn>).mockImplementation((id: string) => {
      if (id === 'about') return aboutElement;
      if (id === 'home') return homeElement;
      return null;
    });

    const onActiveSectionChange = vi.fn();
    render(<NavbarWithScrollHighlight onActiveSectionChange={onActiveSectionChange} />);

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 400, writable: true, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });

    expect(onActiveSectionChange).toHaveBeenCalledWith('about');
  });

  it('测试2: 滚动到 "services" 区域时，activeSection 应更新为 "services"', () => {
    const servicesElement = createMockElement('services', 1000, 400);
    const aboutElement = createMockElement('about', 500, 500);

    (document.getElementById as ReturnType<typeof vi.fn>).mockImplementation((id: string) => {
      if (id === 'services') return servicesElement;
      if (id === 'about') return aboutElement;
      return null;
    });

    const onActiveSectionChange = vi.fn();
    render(<NavbarWithScrollHighlight onActiveSectionChange={onActiveSectionChange} />);

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 900, writable: true, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });

    expect(onActiveSectionChange).toHaveBeenCalledWith('services');
  });

  it('测试3: 组件卸载时，滚动事件监听器应被正确移除（无内存泄漏）', () => {
    const addEventListenerSpy = vi.spyOn(window, 'addEventListener');
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = render(<NavbarWithScrollHighlight />);

    const scrollHandler = addEventListenerSpy.mock.calls.find(
      ([event]) => event === 'scroll'
    )?.[2];

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(removeEventListenerSpy.mock.calls[0][1]).toBe(scrollHandler);
  });
});

describe('Navbar Scroll Highlight - IntersectionObserver Implementation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.getElementById = vi.fn();

    global.IntersectionObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: vi.fn(),
      root: null,
      thresholds: [],
      takeRecords: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.restoreAllMocks();
  });

  it('测试4: 使用 IntersectionObserver 重构后的版本，验证回调触发逻辑', () => {
    const aboutElement = createMockElement('about', 500, 400);
    const servicesElement = createMockElement('services', 1000, 400);

    (document.getElementById as ReturnType<typeof vi.fn>).mockImplementation((id: string) => {
      if (id === 'about') return aboutElement;
      if (id === 'services') return servicesElement;
      return null;
    });

    const onActiveSectionChange = vi.fn();
    let observeCallback: (entry: IntersectionObserverEntry) => void;

    global.IntersectionObserver = vi.fn().mockImplementation((callback) => {
      observeCallback = (entry: IntersectionObserverEntry) => {
        callback([entry], vi.fn() as unknown as IntersectionObserver);
      };
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
        root: null,
        thresholds: [],
        takeRecords: vi.fn(),
      };
    });

    render(<NavbarWithIntersectionObserver onActiveSectionChange={onActiveSectionChange} />);

    const mockEntry: IntersectionObserverEntry = {
      target: aboutElement,
      isIntersecting: true,
      intersectionRatio: 0.5,
      boundingClientRect: {} as DOMRect,
      intersectionRect: {} as DOMRect,
      rootBounds: null,
      time: 0,
    };

    act(() => {
      observeCallback!(mockEntry);
    });

    expect(onActiveSectionChange).toHaveBeenCalledWith('about');
  });

  it('测试4b: IntersectionObserver 断开连接时应正确清理', () => {
    const disconnectSpy = vi.fn();

    global.IntersectionObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      unobserve: vi.fn(),
      disconnect: disconnectSpy,
      root: null,
      thresholds: [],
      takeRecords: vi.fn(),
    }));

    const { unmount } = render(<NavbarWithIntersectionObserver />);

    unmount();

    expect(disconnectSpy).toHaveBeenCalled();
  });
});

describe('Edge Cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('当 section 元素不存在时应不触发更新', () => {
    (document.getElementById as ReturnType<typeof vi.fn>).mockReturnValue(null);

    const onActiveSectionChange = vi.fn();
    render(<NavbarWithScrollHighlight onActiveSectionChange={onActiveSectionChange} />);

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 500, writable: true, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });

    expect(onActiveSectionChange).not.toHaveBeenCalled();
  });

  it('滚动位置在多个 section 重叠区域时应选择第一个匹配的 section', () => {
    const homeElement = createMockElement('home', 0, 600);
    const aboutElement = createMockElement('about', 500, 500);

    (document.getElementById as ReturnType<typeof vi.fn>).mockImplementation((id: string) => {
      if (id === 'home') return homeElement;
      if (id === 'about') return aboutElement;
      return null;
    });

    const onActiveSectionChange = vi.fn();
    render(<NavbarWithScrollHighlight onActiveSectionChange={onActiveSectionChange} />);

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 300, writable: true, configurable: true });
      window.dispatchEvent(new Event('scroll'));
    });

    expect(onActiveSectionChange).toHaveBeenLastCalledWith('home');
  });
});
