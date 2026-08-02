# PROJECT PLANNING

## Project Name

> **Engineering Portfolio Platform**

## Vision

Membangun platform portofolio engineering modern yang menggabungkan website interaktif dan dokumen PDF profesional menggunakan satu sumber data (Single Source of Truth).

Target:

* Website modern
* Responsive
* Dark Mode
* SEO Friendly
* PDF ATS Friendly
* Mudah menambah project
* Mudah maintenance
* Di-host di Vercel

---

# Tech Stack

Frontend

```text
React
Vite
TypeScript
Tailwind CSS
React Router
```

UI

```text
Tailwind CSS
shadcn/ui
Lucide React
```

Animation

```text
Framer Motion
```

PDF

```text
@react-pdf/renderer
```

Syntax Highlight

```text
Shiki
```

Markdown

```text
React Markdown

atau

MDX
```

Deployment

```text
Vercel
```

---

# Design System

Inspirasi

* Apple Documentation
* Vercel
* Stripe Docs
* Linear

Style

```text
Minimal

Whitespace besar

Typography kuat

Sedikit warna

Card sederhana

Rounded Medium

Shadow tipis
```

---

# Color Palette

Primary

```css
#111827
```

Accent

```css
#2563EB
```

Background

```css
#FFFFFF
```

Dark

```css
#0F172A
```

Border

```css
#E5E7EB
```

---

# Typography

Heading

```text
Space Grotesk
```

Body

```text
Inter
```

Code

```text
JetBrains Mono
```

---

# UI Components

Navbar

Sidebar

Footer

Section Title

Card

Timeline

Badge

Project Card

Technology Chip

Image Gallery

Architecture Viewer

Code Block

Alert

Callout

PDF Button

Theme Toggle

Scroll Progress

Search

Breadcrumb

---

# Website Sitemap

```text
/

About

Experience

Projects

Publication

Certification

Skills

Contact
```

---

# Project Detail

```text
/project/:slug

Overview

Problem

Objectives

Architecture

Tech Stack

Features

Database

API

Testing

Performance

Lessons Learned

Gallery

Github

Demo

Download PDF
```

---

# Folder Structure

```
src/

├── assets/
│
├── components/
│   ├── ui/
│   ├── common/
│   ├── layout/
│   ├── project/
│   ├── pdf/
│   └── markdown/
│
├── data/
│   ├── profile.ts
│   ├── experience.ts
│   ├── skills.ts
│   ├── publication.ts
│   ├── projects/
│   │      booking-system.ts
│   │      hydroponic.ts
│   │      hris.ts
│   │
│   └── certificates.ts
│
├── hooks/
│
├── layouts/
│
├── pages/
│
├── routes/
│
├── pdf/
│
├── types/
│
├── utils/
│
└── styles/
```

---

# Single Source of Truth

Semua informasi berasal dari folder

```
data/
```

Misalnya

```
booking-system.ts
```

berisi

```text
Title

Description

Tech Stack

Architecture

Images

Github

Demo

Performance

Lessons Learned
```

Website membaca data ini.

PDF juga membaca data ini.

Tidak ada data yang ditulis dua kali.

---

# Project Content Structure

Setiap project wajib memiliki

```
Overview

Background

Problem Statement

Solution

Architecture

Database Design

API Design

Authentication

Authorization

Workflow

Deployment

Monitoring

Performance

Testing

Challenges

Lessons Learned

Future Improvement
```

Jika project IoT

tambahkan

```
Hardware

Sensor

Pin Mapping

Flow

PCB

Power Supply

Cloud Integration
```

---

# PDF Planning

Menggunakan

```
@react-pdf/renderer
```

Setiap halaman

```
A4

Portrait
```

Section

```
Cover

Profile

Experience

Projects

Publication

Certificates

Contact
```

Setiap Project

```
maksimal 2 halaman

atau

otomatis lanjut halaman berikutnya
```

---

# Routing

```
/

/about

/projects

/project/:slug

/publication

/contact

/resume

/pdf
```

---

# Home Page

Hero

↓

Featured Project

↓

Experience

↓

Publication

↓

Skills

↓

Contact

↓

Footer

---

# Hero Section

```
Akbar Muhammad Sadat

Backend Engineer

AI Engineer

IoT Developer
```

Button

```
View Projects

Download Portfolio

Github

LinkedIn
```

---

# Project Card

```
Image

↓

Title

↓

Description

↓

Technology

↓

Read Case Study
```

Hover

```
Scale 1.02

Soft Shadow
```

---

# Project Detail Style

Apple Documentation

```
Sidebar

Overview

Architecture

API

Database

Testing

Performance

Lesson Learned
```

Di kanan

```
Content
```

---

# Sidebar

Sticky

```
Overview

Problem

Architecture

Database

Testing

Deployment
```

Scroll otomatis mengikuti section.

---

# Image Gallery

Klik gambar

↓

Fullscreen

↓

Zoom

↓

Caption

---

# Theme

Support

```
System

Dark

Light
```

Disimpan pada

```
localStorage
```

---

# Search

Cari

```
Project

Technology

Publication

Certificate
```

Mirip Apple Docs.

---

# PDF Button

Di setiap project

```
Download PDF
```

Bukan screenshot.

Melainkan generate

```
Project PDF
```

---

# Future Feature

Version 2

```
Blog

Articles

Bookmarks

Project Tags

Project Filtering

Reading Time

Visitor Analytics

Resume Generator

Multi Language

RSS Feed
```

---

# Development Roadmap

## Phase 1

Project Initialization

* Setup Vite + React + TypeScript
* Setup Tailwind CSS
* Konfigurasi ESLint, Prettier, Husky
* Setup struktur folder
* Konfigurasi path alias (`@/`)
* Integrasi shadcn/ui dan Lucide React
* Konfigurasi font (Inter, Space Grotesk, JetBrains Mono)
* Implementasi Dark Mode

**Output:** fondasi proyek siap digunakan.

---

## Phase 2

Design System

* Definisi warna, spacing, radius, shadow
* Pembuatan komponen dasar (Button, Card, Badge, Container, Section)
* Layout utama (Navbar, Sidebar, Footer)
* Responsive layout

**Output:** sistem desain konsisten.

---

## Phase 3

Single Source of Truth

* Definisikan seluruh tipe data (`Profile`, `Project`, `Experience`, dll.)
* Buat file data awal
* Validasi struktur data
* Utility untuk membaca dan memformat data

**Output:** seluruh konten berasal dari satu sumber.

---

## Phase 4

Website Core

* Home
* About
* Skills
* Experience
* Publications
* Certifications
* Contact

**Output:** website profil lengkap.

---

## Phase 5

Project Case Study

* Daftar proyek
* Halaman detail proyek
* Sidebar navigasi
* Markdown/MDX untuk dokumentasi
* Diagram, galeri, code block, callout

**Output:** setiap proyek menjadi studi kasus engineering.

---

## Phase 6

PDF Engine

* Template PDF A4
* Cover, profil, pengalaman, proyek
* Page break otomatis
* Embed font
* Link yang dapat diklik
* Metadata PDF

**Output:** PDF profesional yang tidak mengalami *cropping*.

---

## Phase 7

Optimization

* SEO (meta, Open Graph, sitemap)
* Lazy loading gambar
* Optimasi aset
* Lighthouse ≥ 95
* Accessibility (WCAG dasar)

**Output:** performa dan aksesibilitas tinggi.

---

## Phase 8

Deployment

* Deploy ke Vercel
* Custom domain (opsional)
* Analytics
* Monitoring error
* CI/CD sederhana melalui GitHub

**Output:** website siap dipublikasikan.

---

## Phase 9

Maintenance & Expansion

* Penambahan proyek cukup melalui folder `data/` dan `content/`
* Penambahan artikel teknis
* Dukungan multi-bahasa
* Dashboard analitik pengunjung
* Versi PDF per proyek dan PDF keseluruhan

---

# Prinsip Arsitektur

Selama pengembangan, saya menyarankan kita memegang beberapa prinsip agar proyek tetap mudah dikembangkan:

* **Single Source of Truth**: website dan PDF membaca data yang sama.
* **Component-Driven Development**: seluruh UI dibangun dari komponen yang dapat digunakan kembali.
* **Documentation First**: setiap proyek ditulis sebagai dokumentasi teknis, bukan sekadar galeri screenshot.
* **Performance First**: utamakan kecepatan muat, ukuran aset kecil, dan Lighthouse tinggi.
* **Accessibility by Default**: navigasi keyboard, kontras warna, dan struktur heading yang baik.
* **Scalable Content**: menambah proyek baru tidak memerlukan perubahan kode inti, cukup menambahkan data dan kontennya.

Dengan planning ini, proyek akan terasa seperti dokumentasi produk engineering ala **Apple Developer Documentation**, namun tetap berfungsi sebagai portofolio profesional yang kuat untuk recruiter maupun software engineer.
