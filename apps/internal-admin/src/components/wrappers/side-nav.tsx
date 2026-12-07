"use client";

import { NavWrapperType } from "@/components/component.type";
import { NavWrapper } from "@/components/wrappers/nav-wrapper";
import { LogoutWrapper } from "@/components/wrappers/logout-wrapper";
import { ThemeToggle } from "@/components/wrappers/theme-toggle";
import { useAdminProfile } from "@/features/auth/hooks/useAdminProfile";
import { useTheme } from "@/shared/hooks/useTheme";
import { useAuthStore } from "@/shared/store/auth.store";
import { Container, Text } from "@resonance/ui";
import {
  AgencyIcon,
  DashboardIcon,
  DrawerInIcon,
  DrawerOutIcon,
  SettingsIcon,
  SubscriptionIcon,
  TeamsIcon,
  ThemeIcon2,
} from "@resonance/ui/icons";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const SideNav = () => {
  const router = useRouter();
  const { fullName, email, isLoading } = useAdminProfile();
  const { clearAuth } = useAuthStore();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  const navItems: NavWrapperType[] = [
    {
      label: "Dashboard",
      clickAction: () => router.push("/dashboard"),
      subItem: [],
      icon: DashboardIcon,
      href: "/dashboard",
    },
    {
      label: "Agencies",
      clickAction: () => router.push("/agencies"),
      subItem: [],
      icon: AgencyIcon,
      href: "/agencies",
    },
    {
      label: "Subscriptions",
      clickAction: () => router.push("/subscriptions"),
      subItem: [],
      icon: SubscriptionIcon,
      href: "/subscriptions",
    },
    {
      label: "Teams",
      clickAction: () => {},
      subItem: [
        {
          label: "Team Members",
          href: "/teams/team-members",
          action: () => router.push("/teams/team-members"),
        },
        {
          label: "Audit",
          href: "/teams/audit",
          action: () => router.push("/teams/audit"),
        },
      ],
      icon: TeamsIcon,
    },
  ];

  const navItem2: NavWrapperType[] = [
    {
      label: "Settings",
      clickAction: () => router.push("/settings"),
      subItem: [],
      icon: SettingsIcon,
      href: "/settings",
    },
    {
      label: "Theme",
      clickAction: toggleTheme,
      subItem: [],
      icon: ThemeIcon2,
      trailing: <ThemeToggle theme={theme} />,
    },
  ];

  const CollapseIcon = collapsed ? DrawerOutIcon : DrawerInIcon;

  return (
    <Container
      className={`relative shrink-0 h-screen flex flex-col justify-between bg-background py-4 transition-[width] duration-200 ${collapsed ? "w-20 px-3" : "w-61 px-5"}`}
    >
      <Container
        as="button"
        type="button"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setCollapsed((prev) => !prev)}
        className="absolute right-0 top-4 h-6 w-6 pl-1 flex items-center justify-center rounded-l-full bg-brand-secondary-bg-light border border-r-0 border-brand-secondary-border cursor-pointer"
      >
        <CollapseIcon size={14} className="text-primary" />
      </Container>

      <Container>
        <Container
          className={`pb-4 border-b border-border mb-2 ${collapsed ? "pt-8 flex justify-center" : "pl-2"}`}
        >
          <Image
            width={collapsed ? 40 : 64}
            height={collapsed ? 29 : 47}
            src="/assets/svgs/logo.svg"
            alt="Logo"
          />
        </Container>
        <Container>
          {!collapsed && (
            <Container className="pt-4 mb-2">
              <Text tone="secondary" variant="bodyXSmall">
                Main Menu
              </Text>
            </Container>
          )}
          <Container className={collapsed ? "pt-4" : ""}>
            {navItems.map((item, index) => {
              return (
                <NavWrapper
                  item={item}
                  key={index}
                  collapsed={collapsed}
                  onExpand={() => setCollapsed(false)}
                />
              );
            })}
          </Container>
        </Container>

        <Container className="mt-6">
          {!collapsed && (
            <Container className="mb-2">
              <Text tone="secondary" variant="bodyXSmall">
                Others
              </Text>
            </Container>
          )}
          <Container>
            {navItem2.map((item, index) => {
              return (
                <NavWrapper
                  item={item}
                  key={index}
                  collapsed={collapsed}
                  onExpand={() => setCollapsed(false)}
                />
              );
            })}
          </Container>
        </Container>
      </Container>
      <LogoutWrapper
        name={isLoading ? "…" : (fullName ?? "—")}
        email={isLoading ? "" : (email ?? "")}
        collapsed={collapsed}
        onLogout={handleLogout}
      />
    </Container>
  );
};
