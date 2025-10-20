# Tugas Mid Test - Software Testing and Quality

**Nama:** Muh. Rinaldi Ruslan
**NIM:** H071231074
**Mata Kuliah:** Software Testing and Quality

## Deskripsi Proyek
Repository ini berisi skrip *test automation* untuk 4 *test case* yang ditugaskan (TC_004, TC_006, TC_008, TC_019). Pengujian diimplementasikan menggunakan dua *framework* yang berbeda: Cypress dan Selenium.

Target aplikasi yang diuji: `https://www.saucedemo.com/v1/`

## Struktur Folder
* `/proyek-cypress`: Berisi implementasi tes menggunakan Cypress.
* `/proyek-selenium`: Berisi implementasi tes menggunakan Selenium WebDriver (Node.js).

---

## 1. Proyek Cypress (`/proyek-cypress`)

### Cara Menjalankan Tes
1.  Buka terminal dan masuk ke direktori: `cd proyek-cypress`
2.  Instal *dependencies* (jika folder `node_modules` tidak disertakan): `npm install`
3.  Buka Cypress Test Runner: `npx cypress open`
4.  Pilih "E2E Testing" dan pilih browser.
5.  Klik pada salah satu file tes di bawah ini untuk menjalankannya:
    * `TC_004.cy.js`
    * `TC_006.cy.js`
    * `TC_008.cy.js`
    * `TC_019.cy.js`

---

## 2. Proyek Selenium (`/proyek-selenium`)

### Cara Menjalankan Tes
1.  Buka terminal dan masuk ke direktori: `cd proyek-selenium`
2.  Instal *dependencies* (jika folder `node_modules` tidak disertakan): `npm install`
3.  Jalankan setiap skrip tes satu per satu menggunakan Node.js:

    ```bash
    node TC_004_selenium.js
    ```
    ```bash
    node TC_006_selenium.js
    ```
    ```bash
    node TC_008_selenium.js
    ```
    ```bash
    node TC_019_selenium.js
    ```

---

## Ringkasan Hasil Tes

Berikut adalah hasil yang diharapkan dari eksekusi keempat *test case*, sesuai dengan temuan selama pengujian:

| Test Case | Deskripsi | Hasil yang Diharapkan | Catatan |
| :--- | :--- | :--- | :--- |
| **TC_004** | Login Kosong | **PASS** | Aplikasi berhasil menampilkan error "Username is required". |
| **TC_006** | Login Pass Saja | **PASS** | Aplikasi berhasil menampilkan error "Username is required". |
| **TC_008** | Logout | **PASS** | Pengguna berhasil logout dan kembali ke halaman login (`index.html`). |
| **TC_019** | Keranjang Kosong | **FAIL** | **(SESUAI EKSPEKTASI)** Skrip gagal karena aplikasi *tidak* menampilkan teks "Your cart is empty", yang membuktikan bahwa *test case* ini `fail` sesuai CSV. |