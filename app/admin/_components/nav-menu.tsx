"use client"

import Link from "next/link"
import * as React from "react"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  CreditCard,
  FileText,
  Landmark,
  LayoutDashboard,
  Settings,
  Target,
  Users,
  Wallet,
} from "lucide-react"

export const navMenu = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Ringkasan kondisi keuangan & aset keluarga",
  },
  {
    label: "Keuangan",
    icon: Wallet,
    items: [
      {
        title: "Pemasukan",
        href: "/keuangan/pemasukan",
        description: "Catat gaji dan sumber pemasukan lainnya",
      },
      {
        title: "Pengeluaran",
        href: "/keuangan/pengeluaran",
        description: "Kelola pengeluaran harian & bulanan",
      },
      {
        title: "Anggaran",
        href: "/keuangan/anggaran",
        description: "Atur dan kontrol budget keluarga",
      },
      {
        title: "Laporan",
        href: "/keuangan/laporan",
        description: "Laporan keuangan periodik",
      },
    ],
  },
  {
    label: "Aset",
    icon: Landmark,
    items: [
      {
        title: "Aset Tetap",
        href: "/aset/tetap",
        description: "Properti, kendaraan, dan barang berharga",
      },
      {
        title: "Aset Finansial",
        href: "/aset/finansial",
        description: "Tabungan, deposito, investasi",
      },
      {
        title: "Penyusutan",
        href: "/aset/penyusutan",
        description: "Nilai aset dari waktu ke waktu",
      },
    ],
  },
  {
    label: "Utang",
    icon: CreditCard,
    items: [
      {
        title: "Cicilan",
        href: "/utang/cicilan",
        description: "KPR, kendaraan, dan cicilan lainnya",
      },
      {
        title: "Kartu Kredit",
        href: "/utang/kartu-kredit",
        description: "Limit, tagihan, dan jatuh tempo",
      },
    ],
  },
  {
    label: "Keluarga",
    icon: Users,
    items: [
      {
        title: "Anggota",
        href: "/keluarga/anggota",
        description: "Manajemen anggota keluarga",
      },
      {
        title: "Hak Akses",
        href: "/keluarga/akses",
        description: "Atur peran dan izin",
      },
    ],
  },
  {
    label: "Perencanaan",
    icon: Target,
    items: [
      {
        title: "Target Keuangan",
        href: "/perencanaan/target",
        description: "Dana pendidikan, darurat, dll",
      },
      {
        title: "Proyeksi",
        href: "/perencanaan/proyeksi",
        description: "Simulasi keuangan masa depan",
      },
    ],
  },
  {
    label: "Dokumen",
    href: "/dokumen",
    icon: FileText,
    description: "Arsip bukti transaksi & sertifikat",
  },
  {
    label: "Pengaturan",
    href: "/pengaturan",
    icon: Settings,
    description: "Preferensi aplikasi & keamanan",
  },
]

export function NavI() {
  const isMobile = useIsMobile()

  return (
    <NavigationMenu viewport={isMobile}>
      <NavigationMenuList className="flex-wrap">
        {navMenu.map((menu) => (
          <NavigationMenuItem key={menu.label}>
            {menu.items ? (
              <>
                <NavigationMenuTrigger>
                  <menu.icon className="mr-2 h-4 w-4" />
                  {menu.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {menu.items.map((item) => (
                      <ListItem
                        key={item.title}
                        href={item.href}
                        title={item.title}
                      >
                        {item.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href={menu.href!}>
                   {/* <menu.icon className="mr-2 h-4 w-4" /> */}
                  {menu.label}
                </Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}