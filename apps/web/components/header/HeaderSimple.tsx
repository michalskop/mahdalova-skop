'use client';

import { useState, useEffect } from 'react';
import { Box, Container, Group, Burger, Drawer, Stack, useMantineColorScheme, useMantineTheme } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from '@mantine/core';
import { IconSearch, IconChevronDown } from '@tabler/icons-react';
import LogoWithText from '@/components/common/LogoWithText';
import { SupportMenuButton } from '@/components/common/SupportMenuButton';
import { Arrow } from '@repo/ui/components/Arrow';
import classes from './HeaderSimple.module.css';
import { useGlidingPointer } from './useGlidingPointer';

const navLinks = [
  { link: '/tag/volby', label: 'Volby' },
  { link: '/kontext', label: 'Kontext' },
  { link: '/podcasty', label: 'Podcasty' },
];

// „O nás" dropdown (desktop hover); on mobile both are plain drawer links.
const aboutLinks = [
  { href: '/o-nas', label: 'O nás' },
  { href: '/podporte-nas', label: 'Podpořte nás' },
];

const specialsLinks = [
  { href: '/specialy/komunalni-a-senatni-volby-2026', label: 'Komunální a senátní volby 2026' },
  { href: '/specialy/data-pro-budouci-premierku', label: 'Data pro budoucí premiérku' },
  { href: '/specialy/svobodna-media', label: 'Svobodná média' },
  // řada Profily pod Svobodnými médii, před Karlovými Vary (Kateřina 13. 12. 2026)
  { href: '/specialy/profily', label: 'Profily' },
  { href: '/specialy/kviff', label: 'Festival Karlovy Vary v datech' },
  { href: '/specialy/investigace', label: 'M & Š investigace' },
  { href: '/specialy/klima', label: 'Data o klimatu' },
  { href: 'https://snemovna.datatimes.cz', label: 'Sněmovna.DataTimes.cz ↗', external: true },
  { href: 'https://mandaty.cz', label: 'Mandáty.cz ↗', external: true },
];

export function HeaderSimple() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const theme = useMantineTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const logoColor = scrolled ? theme.colors.brand[6] : theme.colors.background[9];
  const headerHeight = scrolled ? '60px' : '56px';

  // Zkrácená vlnitá šipka jako „ukazovátko" v dropdownu speciálů: stejná šipka
  // jako u rubrik, ale viewBox oříznutý jen na špičku + první vlnku (celá šipka
  // je 0 0 400 200). Jedna sdílená pro celé menu – klouže za myší mezi
  // položkami (useGlidingPointer), styl v CSS (.specialsPointer).
  const { containerProps: pointerContainerProps, pointerRef } = useGlidingPointer();
  const specialsPointer = (
    <div ref={pointerRef} className={classes.specialsPointer} data-visible="false" aria-hidden>
      <Arrow viewBox="0 54 380 128" width={36} height={12} color="#ffffff" />
    </div>
  );
  // Same gliding pointer for the „O nás" dropdown (own instance, own menu).
  const { containerProps: aboutPointerContainerProps, pointerRef: aboutPointerRef } = useGlidingPointer();
  const aboutPointer = (
    <div ref={aboutPointerRef} className={classes.specialsPointer} data-visible="false" aria-hidden>
      <Arrow viewBox="0 54 380 128" width={36} height={12} color="#ffffff" />
    </div>
  );

  const desktopNavItems = (
    <>
      {/* Lupa ikona pro hledání – první v pořadí (hned za tlačítkem Podpořte nás). */}
      <Link
        href="/search"
        className={`${classes.link} ${pathname === '/search' ? classes.linkActive : ''}`}
        aria-label="Hledat"
        title="Hledat"
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '8px' }}
      >
        <IconSearch size={18} stroke={1.8} />
      </Link>

      {/* Speciály Dropdown */}
      <Menu trigger="hover" openDelay={40} closeDelay={140} shadow="lg" width={300}>
        <Menu.Target>
          <Link
            href="/specialy"
            className={classes.link}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <span>Speciály</span>
            <IconChevronDown size={14} stroke={1.8} />
          </Link>
        </Menu.Target>
        <Menu.Dropdown className={classes.specialsDropdown} style={{ zIndex: 1100 }} {...pointerContainerProps}>
          {specialsPointer}
          {specialsLinks.map(item =>
            item.external ? (
              <Menu.Item
                key={item.href}
                component="a"
                href={item.href}
                target="_blank"
                className={classes.specialsItem}
                data-pointer-item
              >
                {item.label}
              </Menu.Item>
            ) : (
              <Menu.Item
                key={item.href}
                component={Link}
                href={item.href}
                className={classes.specialsItem}
                data-pointer-item
              >
                {item.label}
              </Menu.Item>
            ),
          )}
          <Menu.Divider className={classes.specialsDivider} />
          <Menu.Item
            component={Link}
            href="/specialy"
            className={classes.specialsOverview}
          >
            Přehled všech speciálů
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      {navLinks.map(link => (
        <Link
          href={link.link}
          key={link.label}
          className={`${classes.link} ${pathname === link.link ? classes.linkActive : ''}`}
          onClick={close}
        >
          {link.label}
        </Link>
      ))}

      {/* O nás Dropdown */}
      <Menu trigger="hover" openDelay={40} closeDelay={140} shadow="lg" width={200} position="bottom-end">
        <Menu.Target>
          <Link
            href="/o-nas"
            className={`${classes.link} ${aboutLinks.some(item => item.href === pathname) ? classes.linkActive : ''}`}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <span>O nás</span>
            <IconChevronDown size={14} stroke={1.8} />
          </Link>
        </Menu.Target>
        <Menu.Dropdown className={classes.specialsDropdown} style={{ zIndex: 1100 }} {...aboutPointerContainerProps}>
          {aboutPointer}
          {aboutLinks.map(item => (
            <Menu.Item key={item.href} component={Link} href={item.href} className={classes.specialsItem} data-pointer-item>
              {item.label}
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>
    </>
  );

  const mobileItems = (
    <>
      <Link
        href="/specialy"
        className={`${classes.mobileLink} ${pathname?.startsWith('/specialy') ? classes.mobileLinkActive : ''}`}
        onClick={close}
      >
        Speciály
      </Link>
      {navLinks.map(link => (
        <Link
          href={link.link}
          key={link.label}
          className={`${classes.mobileLink} ${pathname === link.link ? classes.mobileLinkActive : ''}`}
          onClick={close}
        >
          {link.label}
        </Link>
      ))}
      {aboutLinks.map(item => (
        <Link
          href={item.href}
          key={item.href}
          className={`${classes.mobileLink} ${pathname === item.href ? classes.mobileLinkActive : ''}`}
          onClick={close}
        >
          {item.label}
        </Link>
      ))}
      <Link
        href="/search"
        className={`${classes.mobileLink} ${pathname === '/search' ? classes.mobileLinkActive : ''}`}
        onClick={close}
        style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
      >
        <IconSearch size={18} stroke={1.8} />
        <span>Hledat</span>
      </Link>
    </>
  );

  if (!mounted) {
    return (
      <header className={classes.header} style={{ height: headerHeight }}>
        <Container size="md" className={classes.inner}>
          <LogoWithText color={logoColor} size="md" scrolled={scrolled} />
          <Group gap={5} visibleFrom="md">
            {desktopNavItems}
          </Group>
        </Container>
      </header>
    );
  }

  return (
    <>
      <header 
        className={classes.header}
        style={{
          background: theme.colors.brandRoyalBlue[9],
          paddingBottom: '0',
          borderBottom: 'none',
          height: headerHeight 
        }}
      >
        <Container 
          size="md"
          className={classes.inner}
          flex="flex" 
          style={{ justifyContent: 'space-between', alignItems: 'center', gap: 'clamp(6px, 2vw, 20px)', paddingBottom: '0', borderBottom: 'none' }}
        >
          <Box style={{ flexShrink: 0 }}>
            <LogoWithText color={logoColor} scrolled={scrolled} />
          </Box>
          <Group wrap="nowrap" style={{ flexShrink: 0, gap: 'clamp(8px, 2.5vw, 16px)' }}>
            <SupportMenuButton compactOnMobile />
            <Group gap={10} visibleFrom="md" wrap="nowrap">
              {desktopNavItems}
            </Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="md" size="sm" color={theme.colors.brand[5]} />
          </Group>
        </Container>
      </header>

      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        title="Menu"
        hiddenFrom="md"
        zIndex={1000}
      >
        <Stack>
          {mobileItems}
        </Stack>
      </Drawer>
    </>
  );
}