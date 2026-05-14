import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { useState, useEffect } from 'react'

vi.mock('framer-motion', () => {
  const motion = new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (typeof prop === 'string') {
          return prop
        }
        return 'div'
      },
    }
  ) as unknown as Record<string, string>

  return {
    motion,
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { current: 0 } }),
    useTransform: () => 0,
  }
})

vi.mock('lucide-react', () => {
  const icons = [
    'Phone', 'MapPin', 'Clock', 'Star', 'ArrowRight', 'Menu', 'X', 'Shield',
    'Award', 'Droplets', 'Heart', 'Send', 'Check', 'Waves', 'Sparkles',
    'Activity', 'Wind', 'Leaf', 'Sun', 'Moon', 'RefreshCw',
  ]
  const mocked: Record<string, React.FC> = {}
  icons.forEach((name) => {
    mocked[name] = () =>
      React.createElement('span', { 'data-testid': `icon-${name}` })
  })
  return mocked
})

import App from '../App'

function createMockElement(
  id: string,
  offsetTop: number,
  offsetHeight: number
): HTMLElement {
  const el = document.createElement('div')
  el.id = id
  Object.defineProperty(el, 'offsetTop', {
    value: offsetTop,
    writable: true,
    configurable: true,
  })
  Object.defineProperty(el, 'offsetHeight', {
    value: offsetHeight,
    writable: true,
    configurable: true,
  })
  return el
}

describe('Navbar scroll highlighting (scroll event)', () => {
  let addEventListenerSpy: ReturnType<typeof vi.spyOn>
  let removeEventListenerSpy: ReturnType<typeof vi.spyOn>
  let getElementByIdSpy: ReturnType<typeof vi.spyOn>

  const mockElements: Record<string, HTMLElement> = {
    home: createMockElement('home', 0, 800),
    about: createMockElement('about', 800, 600),
    services: createMockElement('services', 1400, 600),
    gallery: createMockElement('gallery', 2000, 600),
    testimonials: createMockElement('testimonials', 2600, 600),
    contact: createMockElement('contact', 3200, 600),
  }

  beforeEach(() => {
    addEventListenerSpy = vi.spyOn(window, 'addEventListener')
    removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')

    getElementByIdSpy = vi
      .spyOn(document, 'getElementById')
      .mockImplementation((id: string) => mockElements[id] ?? null)

    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  it('should update activeSection to "about" when scrolling to the about region', async () => {
    render(React.createElement(App))

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    )

    Object.defineProperty(window, 'scrollY', {
      value: 950,
      writable: true,
      configurable: true,
    })

    await act(async () => {
      window.dispatchEvent(new Event('scroll'))
    })

    const aboutButtons = screen.getAllByText('about')
    const desktopAboutButton = aboutButtons[0]
    expect(desktopAboutButton.className).toContain('text-aqua-400')
  })

  it('should update activeSection to "services" when scrolling to the services region', async () => {
    render(React.createElement(App))

    Object.defineProperty(window, 'scrollY', {
      value: 1550,
      writable: true,
      configurable: true,
    })

    await act(async () => {
      window.dispatchEvent(new Event('scroll'))
    })

    const servicesButtons = screen.getAllByText('services')
    const desktopServicesButton = servicesButtons[0]
    expect(desktopServicesButton.className).toContain('text-aqua-400')
  })

  it('should remove scroll event listener on unmount (no memory leak)', () => {
    const { unmount } = render(React.createElement(App))

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    )

    const scrollHandler = addEventListenerSpy.mock.calls.find(
      ([event]: [string, ...unknown[]]) => event === 'scroll'
    )?.[1]

    unmount()

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      scrollHandler
    )
  })
})

function useScrollSpy(sections: string[], offset: number = 150) {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sections.forEach((section) => {
      const el = document.getElementById(section)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section)
          }
        },
        { rootMargin: `-${offset}px 0px 0px 0px` }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [])

  return activeSection
}

function ScrollSpyTestComponent() {
  const activeSection = useScrollSpy(['home', 'about', 'services'])
  return React.createElement(
    'div',
    null,
    React.createElement(
      'nav',
      null,
      ['home', 'about', 'services'].map((s) =>
        React.createElement(
          'button',
          {
            key: s,
            'data-testid': `nav-${s}`,
            className: activeSection === s ? 'active' : '',
          },
          s
        )
      )
    ),
    React.createElement('section', { id: 'home' }, 'Home'),
    React.createElement('section', { id: 'about' }, 'About'),
    React.createElement('section', { id: 'services' }, 'Services')
  )
}

describe('Navbar scroll highlighting (IntersectionObserver)', () => {
  let observeSpy: ReturnType<typeof vi.fn>
  let disconnectSpy: ReturnType<typeof vi.fn>
  let observerCallbacks: Array<(entries: IntersectionObserverEntry[]) => void>

  beforeEach(() => {
    observerCallbacks = []
    observeSpy = vi.fn()
    disconnectSpy = vi.fn()

    vi.stubGlobal(
      'IntersectionObserver',
      vi.fn((callback: (entries: IntersectionObserverEntry[]) => void) => {
        observerCallbacks.push(callback)
        return {
          observe: observeSpy,
          disconnect: disconnectSpy,
          unobserve: vi.fn(),
          takeRecords: vi.fn(() => []),
          root: null,
          rootMargin: '',
          thresholds: [],
        }
      })
    )

    const aboutEl = createMockElement('about', 800, 600)
    const servicesEl = createMockElement('services', 1400, 600)
    const homeEl = createMockElement('home', 0, 800)

    vi.spyOn(document, 'getElementById').mockImplementation((id: string) => {
      const map: Record<string, HTMLElement> = {
        home: homeEl,
        about: aboutEl,
        services: servicesEl,
      }
      return map[id] ?? null
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    cleanup()
  })

  it('should trigger IntersectionObserver callback and update activeSection', async () => {
    render(React.createElement(ScrollSpyTestComponent))

    expect(observeSpy).toHaveBeenCalledTimes(3)

    const aboutCallback = observerCallbacks[1]
    expect(aboutCallback).toBeDefined()

    await act(async () => {
      aboutCallback([
        {
          isIntersecting: true,
          target: document.getElementById('about')!,
        } as unknown as IntersectionObserverEntry,
      ])
    })

    const aboutButton = screen.getByTestId('nav-about')
    expect(aboutButton.className).toContain('active')

    const homeButton = screen.getByTestId('nav-home')
    expect(homeButton.className).not.toContain('active')
  })

  it('should disconnect all observers on unmount', () => {
    const { unmount } = render(React.createElement(ScrollSpyTestComponent))

    unmount()

    expect(disconnectSpy).toHaveBeenCalledTimes(3)
  })
})