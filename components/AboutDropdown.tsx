import { NavDropdown } from "@/components/NavDropdown";

type Item = { readonly href: string; readonly label: string };

export function AboutDropdown({
  items,
  active,
}: {
  items: readonly Item[];
  active?: boolean;
}) {
  return (
    <NavDropdown
      baseHref="/about"
      baseLabel="About"
      baseLinkId="nav-about-about-link"
      menuId="nav-about-menu"
      triggerId="nav-about-submenu-trigger"
      triggerAriaLabel="Open about page sections menu"
      items={items}
      active={active}
    />
  );
}
