import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    {
      "name": "Home",
      "href": "#hero"
    },
    {
      "name": "Services",
      "href": "#features"
    },
    {
      "name": "Wedding",
      "href": "#product"
    },
    {
      "name": "Testimonials",
      "href": "#testimonial"
    },
    {
      "name": "Contact",
      "href": "#contact"
    },
    {
      "name": "About",
      "href": "#about"
    }
  ];

  return (
    <StyleProvider buttonVariant="bounce" siteBackground="noise" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
          logo="https://storage.googleapis.com/webild/users/user_3I8RKCD4KhsTedKd7w23rtisQwC/uploaded-1787144926642-fln3rjoq.png"
          ctaButton={{
            text: "Book Now",
            href: "#contact",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
          brand="A.N.A Virtual Assistant"
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Admin Support",
                  href: "#",
                },
                {
                  label: "Finance",
                  href: "#",
                },
                {
                  label: "Wedding Planning",
                  href: "#",
                },
              ],
            },
            {
              title: "Follow",
              items: [
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/a.n.a_virtual_assistant_/",
                },
              ],
            },
          ]}
          copyright="© 2024 ANA Virtual Assistant. All rights reserved."
          links={[
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}