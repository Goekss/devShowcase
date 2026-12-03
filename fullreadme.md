# PLC-OptiFlow

**WPF-HMI für eine simulierte Kesselanlage** · **WPF HMI for a simulated boiler** · **Simüle edilmiş kazan için WPF HMI**

[Deutsch](#deutsch) · [English](#english) · [Türkçe](#türkçe)

![Übersicht / Overview / Genel Bakış](docs/screenshots/uebersicht.png)

## Architektur · Architecture · Mimari

Der Backend-Dienst rechnet die Physik, der Client zeigt und steuert.
The backend service owns the physics, the client displays and controls.
Fiziği backend hesaplar, istemci gösterir ve kontrol eder.

```mermaid
graph LR
    subgraph "WPF-Client (OptiCHmiApp)"
        V[Views / XAML] --> VM[ViewModels]
        VM --> I[IPlcService]
        I --> F[FallbackPlcService]
        F --> G[GrpcPlcService]
        F --> S[SimulierterPlcService]
    end
    subgraph "Backend (OptiCHmiApp.Backend)"
        P[PlcService gRPC] --> K[KesselPhysik]
    end
    G -->|gRPC| P
```

---

## Deutsch

### Zweck
Simulierte Kesselanlage mit einer Oberfläche, die sich wie ein echtes HMI bedienen lässt: klare Zustände, Grenzwerte, Alarme und ein nachvollziehbarer Verlauf – vollständig funktionierend statt vieler halbfertiger Funktionen.

### Funktionen
| Bereich | Umsetzung |
|---|---|
| Statusleiste (fest) | Verbindung, Anlagenzustand, Alarmzahl, letzte Aktualisierung und Antwortzeit |
| Alarmbanner | Roter Hinweis mit Direktsprung zur Alarmseite |
| Prozessschema | Kessel, Heizwendel, Pumpe, Vor-/Rücklauf mit Flussanimation, Messstellen TT/TIC |
| Kennzahlen | Temperatur mit Grenzwert-Kadran (80/90 °C), Sollwert, Heizung, Pumpe |
| Trend | Echte Zeitachse, 1 min / 5 min, Grenz- und Sollwertlinien, Messwert am Mauszeiger |
| Regelung | Automatik mit Hysterese, Warnung ab 80 °C, kritisch ab 90 °C, Ziel erreicht → 5 s Countdown → automatische Abschaltung |
| Sicherheit | Notaus mit Verriegelung und Reset |
| Bedienung | Handbetrieb (Pumpe, Heizung, Sollwert), Alarmquittierung |
| Darstellung | Hell/Dunkel, fünf Sprachen (DE, EN, IT, FR, TR) im laufenden Betrieb umschaltbar, Einstellungen unter `%AppData%` |

### Bildschirme
| Seite | Inhalt | Ansicht |
|---|---|---|
| Übersicht | Statusleiste, Kennzahlen, Prozessschema, Temperaturtrend | [uebersicht.png](docs/screenshots/uebersicht.png) |
| Alarme | Aktive und quittierte Alarme, Einzel- und Sammelquittierung | [alarme.png](docs/screenshots/alarme.png) |
| Handbetrieb | Pumpe, Heizung, Sollwert, Notaus | [handbetrieb.png](docs/screenshots/handbetrieb.png) |
| Einstellungen | Backend-Adresse, Abfrageintervall, Design, Sprache | [einstellungen.png](docs/screenshots/einstellungen.png) |

### Voraussetzungen und Start
- .NET 11 SDK, Windows 10/11
- Port `5262` (gRPC über HTTP/2) muss frei sein

```bash
# Terminal 1 – Backend
dotnet run --project OptiCHmiApp.Backend

# Terminal 2 – Client
dotnet run --project OptiCHmiApp
```

Ohne laufendes Backend wechselt der Client automatisch in die Simulation und meldet „Getrennt“.
Die Backend-Adresse wird beim Start gelesen – Änderungen greifen nach einem Neustart des Clients.

### Tests
```bash
dotnet test OptiCHmiApp.Tests
```

10 Tests: Physik (Heizen/Kühlen), Alarmschwellen 80/90 °C, Notaus-Kette, Zielabschaltung, Navigation.

### Umfang und Grenzen
- Eine Maschine (Kessel); keine Benutzer, Rollen oder Datenbank
- Keine echte Steuerung: Simulation im Backend und als Client-Fallback
- Nur Windows (WPF)
- Instrumente und Diagramme sind mit WPF-Mitteln gezeichnet (noch keine Chart-Bibliothek)
- Vorhanden: TwinCAT 3.1 (OOP-PLC, siehe Plc/), ADS-Anbindung, OPC-UA-Server (Demo)
- Geplant: SignalR + React, OxyPlot/LiveCharts2
- PLC-Code und OPC-UA-Server: implementiert, noch nicht mit TwinCAT-Runtime bzw. OPC-UA-Client getestet.

### Lizenz und Voraussetzungen
- TwinCAT 3.1 XAE (Programmierung) ist kostenlos; für die Runtime gibt es eine kostenlose, alle 7 Tage erneuerbare Trial-Lizenz.
- ADS-Port 851, lokale AMS Net ID standardmäßig `127.0.0.1.1.1`.
- Der OPC-UA-Server läuft im Backend (Port 4840); TF6100 wird nicht benötigt.

### Dokumentation
- [Projekt_Regeln.md](Projekt_Regeln.md) – Scope, Regeln und Definition of Done
- [React-MultiScreen.md](React-MultiScreen.md) – Architekturvision, Roadmap und Technologieplan

---

## English

### Purpose
A simulated boiler plant with an interface that behaves like a real HMI: clear states, limit values, alarms and a traceable trend – fully working features instead of many half-finished ones.

### Features
| Area | Implementation |
|---|---|
| Fixed status bar | Connection, plant state, alarm count, last update and response time |
| Alarm banner | Red banner with a direct jump to the alarm page |
| Process schematic | Boiler, heating coil, pump, flow/return lines with flow animation, TT/TIC instruments |
| Key figures | Temperature with limit gauge (80/90 °C), setpoint, heating, pump |
| Trend | Real time axis, 1 min / 5 min, limit and setpoint lines, value under the mouse cursor |
| Control | Automatic mode with hysteresis, warning at 80 °C, critical at 90 °C, setpoint reached → 5 s countdown → automatic shutdown |
| Safety | Emergency stop with interlock and reset |
| Operation | Manual mode (pump, heating, setpoint), alarm acknowledgement |
| Presentation | Light/dark theme, five languages (DE, EN, IT, FR, TR) switchable at runtime, settings stored in `%AppData%` |

### Screens
| Page | Content | View |
|---|---|---|
| Overview | Status bar, key figures, process schematic, temperature trend | [uebersicht.png](docs/screenshots/uebersicht.png) |
| Alarms | Active and acknowledged alarms, single and bulk acknowledgement | [alarme.png](docs/screenshots/alarme.png) |
| Manual mode | Pump, heating, setpoint, emergency stop | [handbetrieb.png](docs/screenshots/handbetrieb.png) |
| Settings | Backend address, polling interval, theme, language | [einstellungen.png](docs/screenshots/einstellungen.png) |

### Requirements and start
- .NET 11 SDK, Windows 10/11
- Port `5262` (gRPC over HTTP/2) must be free

```bash
# Terminal 1 – backend
dotnet run --project OptiCHmiApp.Backend

# Terminal 2 – client
dotnet run --project OptiCHmiApp
```

Without a running backend the client falls back to the simulation and reports "Disconnected".
The backend address is read at startup – changes take effect after restarting the client.

### Tests
```bash
dotnet test OptiCHmiApp.Tests
```

10 tests: physics (heating/cooling), 80/90 °C alarm thresholds, emergency stop chain, setpoint shutdown, navigation.

### Scope and limits
- One machine (boiler); no users, roles or database
- No real controller: simulation in the backend and as a client fallback
- Windows only (WPF)
- Instruments and charts are drawn with plain WPF (no chart library yet)
- Present: TwinCAT 3.1 (OOP PLC, see Plc/), ADS link, OPC UA server (demo)
- Planned: SignalR + React, OxyPlot/LiveCharts2
- PLC code and OPC UA server: implemented, not yet tested against a TwinCAT runtime or an OPC UA client.

### License and requirements
- TwinCAT 3.1 XAE (engineering) is free; the runtime uses a free 7-day renewable trial license.
- ADS port 851, local AMS Net ID defaults to `127.0.0.1.1.1`.
- The OPC UA server runs inside the backend (port 4840); TF6100 is not required.

### Documentation
- [Projekt_Regeln.md](Projekt_Regeln.md) – scope, rules and definition of done
- [React-MultiScreen.md](React-MultiScreen.md) – architecture vision, roadmap and technology plan

---

## Türkçe

### Amaç
Gerçek bir HMI gibi davranan bir arayüzle simüle edilmiş kazan tesisi: net durumlar, limit değerler, alarmlar ve izlenebilir bir trend – yarım kalmış çok özellik yerine tam çalışan özellikler.

### Özellikler
| Alan | Uygulama |
|---|---|
| Sabit durum şeridi | Bağlantı, tesis durumu, alarm sayısı, son güncelleme ve yanıt süresi |
| Alarm bandı | Kırmızı uyarı ve alarm sayfasına doğrudan geçiş |
| Proses şeması | Kazan, ısıtma sargısı, pompa, gidiş/dönüş hatları ve akış animasyonu, TT/TIC ölçüm noktaları |
| KPI kartları | Limit kadranlı sıcaklık (80/90 °C), hedef, ısıtıcı, pompa |
| Trend | Gerçek zaman ekseni, 1 dk / 5 dk, limit ve hedef çizgileri, fare imlecinde anlık değer |
| Kontrol | Histerezisli otomatik mod, 80 °C uyarı, 90 °C kritik, hedefe ulaşınca 5 sn geri sayım ve otomatik duruş |
| Güvenlik | Kilitlemeli acil stop ve reset |
| Kullanım | Manuel mod (pompa, ısıtıcı, hedef), alarm onaylama |
| Görünüm | Açık/koyu tema, beş dil (DE, EN, IT, FR, TR) çalışırken değiştirilebilir, ayarlar `%AppData%` altında |

### Ekranlar
| Sayfa | İçerik | Görünüm |
|---|---|---|
| Genel Bakış | Durum şeridi, KPI kartları, proses şeması, sıcaklık trendi | [uebersicht.png](docs/screenshots/uebersicht.png) |
| Alarmlar | Aktif ve onaylanmış alarmlar, tek tek ve toplu onay | [alarme.png](docs/screenshots/alarme.png) |
| Manuel Mod | Pompa, ısıtıcı, hedef sıcaklık, acil stop | [handbetrieb.png](docs/screenshots/handbetrieb.png) |
| Ayarlar | Backend adresi, sorgulama aralığı, tema, dil | [einstellungen.png](docs/screenshots/einstellungen.png) |

### Gereksinimler ve çalıştırma
- .NET 11 SDK, Windows 10/11
- `5262` portu (HTTP/2 üzerinden gRPC) boş olmalı

```bash
# Terminal 1 – backend
dotnet run --project OptiCHmiApp.Backend

# Terminal 2 – istemci
dotnet run --project OptiCHmiApp
```

Backend çalışmıyorsa istemci otomatik olarak simülasyona geçer ve "Bağlantı yok" gösterir.
Backend adresi başlangıçta okunur – değişiklikler istemci yeniden başlatıldıktan sonra geçerli olur.

### Testler
```bash
dotnet test OptiCHmiApp.Tests
```

10 test: fizik (ısıtma/soğuma), 80/90 °C alarm eşikleri, acil stop zinciri, hedefte otomatik duruş, gezinme.

### Kapsam ve sınırlar
- Tek makine (kazan); kullanıcı, rol veya veritabanı yok
- Gerçek kontrolör yok: backend'de simülasyon, istemcide yedek simülasyon
- Yalnızca Windows (WPF)
- Göstergeler ve grafikler WPF çizimleriyle yapıldı (henüz grafik kütüphanesi yok)
- Mevcut: TwinCAT 3.1 (OOP PLC, bkz. Plc/), ADS bağlantısı, OPC UA server (demo)
- Planlanan: SignalR + React, OxyPlot/LiveCharts2
- PLC kodu ve OPC UA server: uygulandı, henüz TwinCAT runtime veya OPC UA istemcisiyle test edilmedi.

### Lisans ve gereksinimler
- TwinCAT 3.1 XAE (programlama) ücretsizdir; runtime için 7 günde bir yenilenebilen ücretsiz trial lisansı vardır.
- ADS portu 851, yerel AMS Net ID varsayılan `127.0.0.1.1.1`.
- OPC UA server backend'in içinde çalışır (port 4840); TF6100 gerekmez.

### Belgeler
- [Projekt_Regeln.md](Projekt_Regeln.md) – kapsam, kurallar ve tamamlanma kriterleri
- [React-MultiScreen.md](React-MultiScreen.md) – mimari vizyon, yol haritası ve teknoloji planı





# =============================================================================


# =============================================================================



---
title: GoAI ChatLab
emoji: 🚀
colorFrom: blue
colorTo: green
sdk: docker
app_port: 7860
---

# 🚀 GoAI - ChatLab & Assistant



## 🇹🇷 TÜRKCE VERSION

Modern, hızlı ve çok fonksiyonlu bir yapay zeka deneyimi. **GoAI**, OpenRouter API'si aracılığıyla en güçlü AI modellerini tek bir profesyonel arayüzde birleştirirken, gelişmiş döküman analizi yetenekleriyle dökümanlarınızı "okuyabilen" ve görsellerinizi anlamlandırabilen bir yapay zeka ekosistemidir.




![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)
![Node.js](https://img.shields.io/badge/Node.js-6DA55F?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-639?logo=css&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff)
![Vercel](https://img.shields.io/badge/Vercel-%23000000.svg?logo=vercel&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-94A3B8?logo=openrouter&logoColor=fff)
![Visual Studio Code](https://custom-icon-badges.demolab.com/badge/Visual%20Studio%20Code-0078d7.svg?logo=visualstudiocode&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=github-actions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-121013?logo=github&logoColor=white)
![ReadMe](https://img.shields.io/badge/ReadMe-018EF5?logo=readme&logoColor=fff)


---

### ✨ Öne Çıkan Özellikler

- **📁 Akıllı Belge Analizi:** PDF, Word (.docx), Excel (.xlsx, .xls) ve CSV dosyalarının içeriğini otomatik olarak ayıklayıp AI'ya analiz için sunar.
- **🖼️ Vision (Görsel Okuma):** Resim dosyalarını (.png, .jpg, .webp) Vision destekli modellerle doğrudan analiz eder.
- **🤖 Çoklu Model Seçimi:** Sidebar üzerinden OpenRouter'daki ücretsiz (MiniMax, Nemotron, Cohere North, Gemma vb.) modeller arasında dinamik geçiş imkanı.
- **⚙️ Dinamik Sistem Talimatları:** AI'nın kişiliğini ve davranışını anlık olarak "System Anweisung" üzerinden yapılandırabilme.
- **📜 Yerel Hafıza (History):** Tüm sohbet geçmişi tarayıcı hafızasında saklanır; oturumları isimlendirebilir veya yönetebilirsiniz.
- **🎨 Glassmorphism Tasarım:** Vanilla CSS ile tasarlanmış, modern, şeffaf ve premium bir kullanıcı arayüzü.
- **🔒 Güvenli Veri Akışı:** API anahtarı yalnızca sunucu tarafında tutulur (yerel `server/.env`, üretimde sunucu-tarafı secret — Vercel/Cloudflare). Tarayıcıya asla inmez; istekler güvenli proxy üzerinden iletilir.
- **🐳 Bulut Hazır:** Frontend GitHub Pages te, güvenli proxy Vercel de — 7/24 erişilebilir.

---

### 🛠️ Teknoloji Yığını

- **Frontend:** [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org) (TSX), HTML5, Vanilla CSS3.
- **Backend:** [Node.js](https://nodejs.org), [Express.js](https://expressjs.com), Fetch API (native), CORS, dotenv.
- **Dosya İşleme:** [pdfjs-dist](https://mozilla.github.io/pdf.js/) (PDF), [xlsx](https://sheetjs.com) (Excel), [mammoth](https://github.com/mwilliamson/mammoth.js) (Word).
- **AI Entegrasyonu:** [OpenRouter AI API](https://openrouter.ai).
- **DevOps & Dağıtım:** Vercel (serverless proxy), GitHub Pages, GitHub Actions (CI/CD), Docker.
- **UI & Markdown:** [React Markdown](https://github.com/remarkjs/react-markdown), [Highlight.js](https://highlightjs.org).

---

### 🧭 Kullanım Rehberi ve İpuçları

**GoAI - ChatLab**, kullanıcı ve yapay zeka arasındaki etkileşimi en üst düzeye çıkarmak için tasarlanmıştır:

*   **Dinamik Sohbet Deneyimi:** Her türlü görev için (kod yazma, yaratıcı metin, veri analizi) en uygun modeli seçerek sohbeti anında başlatabilirsiniz.
*   **Bağlamsal Belge Analizi:** Dökümanlarınızı veya görsellerinizi sisteme tanıtarak, yapay zekanın bu veriler üzerinde derinlemesine analiz yapmasını sağlayın.
*   **Özelleştirilebilir Yapay Zeka Kimliği:** "System Anweisung" panelini kullanarak asistanınızın uzmanlık alanını ve konuşma tarzını dilediğiniz gibi yapılandırın.
*   **Bağımsız Veri Güvenliği:** Tüm veri trafiği güvenli bir sunucu-taraflı proxy üzerinden yönetilir, bu da API anahtarınızın güvenliğini ve dökümanların hızlı işlenmesini sağlar.

**İpuçları:**
- **System Prompt:** Sidebar'daki "System Anweisung" alanından AI'nın nasıl davranması gerektiğini belirleyebilirsiniz (Örn: "Kısa ve öz cevap ver").
- **Dosya Yükleme:** Dosyaları ataç ikonuna tıklayarak veya sürükleyerek yükleyebilirsiniz. Birden fazla dosyayı aynı anda gönderebilirsiniz.
- **Durdurma (Stop):** Uzun cevaplar sırasında "Stop" butonunu kullanarak akışı anında kesebilirsiniz.

---

### 🚀 Kurulum

#### 1. Sunucu Tarafı (Backend)
```bash
cd server
npm install
```
`server/.env` dosyanızı oluşturun ve API keyinizi ekleyin:
`OPENROUTER_API_KEY=your_openrouter_key`

Sunucuyu başlatın:
```bash
node server.js
```

#### 2. İstemci Tarafı (Frontend)
Yeni bir terminalde:
```bash
npm install
npm start
```

---

### 📂 Dosya Yapısı

```bash
react-ai/
├── api/                # Vercel serverless proxy (Node.js, /chat)
│   └── chat.mjs        # OpenRouter proxy + :free model koruması (+ /health)
├── worker/             # Cloudflare Worker (opsiyonel proxy)
│   └── worker.js       # :free model + max_price 0 koruması (+ /health)
├── vercel.json         # /chat -> /api/chat yönlendirmesi
├── server/             # Node.js Proxy Sunucusu (yerel geliştirme)
│   ├── server.js       # Ana sunucu dosyası (+ /health sağlık kontrolü)
│   └── .env            # API Key konfigürasyonu
├── src/                # React Frontend (TypeScript)
│   ├── aiService/      # API servisi ve Dosya İşleme (aiService.ts, fileParser.ts)
│   ├── Components/     # React Bileşenleri (ChatBox.tsx, Header, InputArea, SettingsPanel)
│   ├── App.tsx         # Ana uygulama mantığı
│   ├── types.ts        # Paylaşılan TypeScript tip tanımları
│   └── theme.css       # Merkezi modern tasarım dosyası
├── tsconfig.json       # TypeScript derleyici yapılandırması
└── README.md
```

---

### 📄 Lisans
Bu proje [MIT](LICENSE) lisansı altında korunmaktadır.

**Geliştiren:** [Onur Gökhan Bicer]
**Versiyon:** 1.3.0 (TypeScript Migration)

---




# 🚀 GoAI - ChatLab & Assistant


## 🇩🇪 VERSION DEUTSCH

Eine moderne, schnelle und multifunktionale KI-Erfahrung. **GoAI** integriert die leistungsstärksten KI-Modelle über die OpenRouter-API in einer einzigen professionellen Benutzeroberfläche und bietet fortschrittliche Dokumentenanalyse-Funktionen, mit denen Ihre Dokumente "gelesen" und Ihre Bilder interpretiert werden können.




![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)
![Node.js](https://img.shields.io/badge/Node.js-6DA55F?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-639?logo=css&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff)
![Vercel](https://img.shields.io/badge/Vercel-%23000000.svg?logo=vercel&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-94A3B8?logo=openrouter&logoColor=fff)
![Visual Studio Code](https://custom-icon-badges.demolab.com/badge/Visual%20Studio%20Code-0078d7.svg?logo=visualstudiocode&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=github-actions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-121013?logo=github&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white)
![ReadMe](https://img.shields.io/badge/ReadMe-018EF5?logo=readme&logoColor=fff)


---

### ✨ Herausragende Merkmale

- **📁 Intelligente Dokumentenanalyse:** Extrahiert automatisch Inhalte aus PDF-, Word- (.docx), Excel- (.xlsx, .xls) und CSV-Dateien für die KI-Analyse.
- **🖼️ Vision-Unterstützung:** Analysiert Bilddateien (.png, .jpg, .webp) direkt mit vision-unterstützten KI-Modellen.
- **🤖 Multi-Modell-Auswahl:** Dynamischer Wechsel zwischen kostenlosen Modellen (MiniMax, Nemotron, Cohere North, Gemma usw.) über die Sidebar.
- **⚙️ Dynamische Systemanweisungen:** Passen Sie die Persönlichkeit und das Verhalten der KI sofort über "System Anweisung" an.
- **📜 Lokaler Verlauf (History):** Der gesamte Chat-Verlauf wird im Browser-Speicher gesichert; Sitzungen können umbenannt oder verwaltet werden.
- **🎨 Glassmorphism Design:** Ein modernes, transparentes Premium-UI, das vollständig mit Vanilla CSS entworfen wurde.
- **🔒 Sicherer Datenfluss:** Der API-Schlüssel bleibt ausschließlich serverseitig (lokal in `server/.env`, in Produktion als Server-Secret — Vercel/Cloudflare). Er gelangt nie in den Browser; Anfragen laufen über einen sicheren Proxy.
- **🐳 Cloud Ready:** Frontend auf GitHub Pages, sicherer Proxy auf Vercel — rund um die Uhr erreichbar.

---

### 🛠️ Technologie-Stack

- **Frontend:** [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org) (TSX), HTML5, Vanilla CSS3.
- **Backend:** [Node.js](https://nodejs.org), [Express.js](https://expressjs.com), Fetch API (native), CORS, dotenv.
- **Dateiverarbeitung:** [pdfjs-dist](https://mozilla.github.io/pdf.js/) (PDF), [xlsx](https://sheetjs.com) (Excel), [mammoth](https://github.com/mwilliamson/mammoth.js) (Word).
- **API-Integration:** [OpenRouter AI API](https://openrouter.ai).
- **DevOps & Deployment:** Vercel (serverless proxy), GitHub Pages, GitHub Actions (CI/CD), Docker.
- **UI & Markdown:** [React Markdown](https://github.com/remarkjs/react-markdown), [Highlight.js](https://highlightjs.org).

---

### 🧭 Benutzerhandbuch und Tipps

**GoAI - ChatLab** wurde entwickelt, um die Interaktion zwischen Benutzer und KI zu optimieren:

*   **Dynamisches Chat-Erlebnis:** Starten Sie Chats sofort, indem Sie das am besten geeignete Modell für jede Aufgabe auswählen (Code-Erstellung, kreatives Schreiben, Datenanalyse).
*   **Kontextbezogene Dokumentenanalyse:** Stellen Sie der KI Ihre Dokumente oder Bilder vor, damit sie diese Daten detailliert analysieren kann.
*   **Anpassbare KI-Identität:** Verwenden Sie das Panel "System Anweisung", um das Fachgebiet und den Gesprächsstil Ihres Assistenten zu konfigurieren.
*   **Unabhängige Datensicherheit:** Der gesamte Datenverkehr wird über einen sicheren serverseitigen Proxy verwaltet, was die Sicherheit Ihres API-Schlüssels und die schnelle Verarbeitung von Dokumenten gewährleistet.

**Tipps:**
- **System Prompt:** Legen Sie in der Sidebar fest, wie sich die KI verhalten soll (z.B. "Antworte kurz und bündig").
- **Dateiupload:** Sie können Dateien hochladen, indem Sie auf das Büroklammer-Symbol klicken oder sie per Drag & Drop verschieben. Mehrere Dateien können gleichzeitig gesendet werden.
- **Stoppen (Stop):** Bei langen Antworten können Sie den Fluss sofort unterbrechen, indem Sie den "Stop"-Button verwenden.

---

### 🚀 Installation

#### 1. Serverseite (Backend)
```bash
cd server
npm install
```
Erstellen Sie Ihre `server/.env` Datei und fügen Sie Ihren API-Key hinzu:
`OPENROUTER_API_KEY=dein_openrouter_key`

Starten Sie den Server:
```bash
node server.js
```

#### 2. Clientseite (Frontend)
In einem neuen Terminal:
```bash
npm install
npm start
```

---

### 📂 Dateistruktur

```bash
react-ai/
├── api/                # Vercel Serverless-Proxy (Node.js, /chat)
│   └── chat.mjs        # OpenRouter-Proxy + :free-Modellschutz (+ /health)
├── worker/             # Cloudflare Worker (optionaler Proxy)
│   └── worker.js       # :free-Modell + max_price-0-Schutz (+ /health)
├── vercel.json         # /chat -> /api/chat Rewrite
├── server/             # Node.js Proxy-Server (lokale Entwicklung)
│   ├── server.js       # Hauptserverdatei (+ /health Healthcheck)
│   └── .env            # API-Key Konfiguration
├── src/                # React Frontend (TypeScript)
│   ├── aiService/      # API-Service und Dateiverarbeitung (aiService.ts, fileParser.ts)
│   ├── Components/     # React-Komponenten (ChatBox.tsx, Header, InputArea, SettingsPanel)
│   ├── App.tsx         # Hauptanwendungslogik
│   ├── types.ts        # Gemeinsame TypeScript-Typdefinitionen
│   └── theme.css       # Zentrales modernes Design
├── tsconfig.json       # TypeScript-Compiler-Konfiguration
└── README.md
```

---

### 📄 Lizenz
Dieses Projekt ist unter der [MIT](LICENSE)-Lizenz geschützt.

**Entwickelt von:** [Onur Gökhan Bicer]
**Version:** 1.3.0 (TypeScript Migration)

---




# 🚀 GoAI - ChatLab & Assistant


## 🇺🇸 VERSION ENGLISH

A modern, fast, and multifunctional AI experience. **GoAI** integrates the most powerful AI models via the OpenRouter API into a single professional interface, providing advanced document analysis capabilities to "read" your documents and interpret your images.




![React](https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB)
![Node.js](https://img.shields.io/badge/Node.js-6DA55F?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-%23404d59.svg?logo=express&logoColor=%2361DAFB)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-639?logo=css&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff)
![npm](https://img.shields.io/badge/npm-CB3837?logo=npm&logoColor=fff)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=fff)
![Vercel](https://img.shields.io/badge/Vercel-%23000000.svg?logo=vercel&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-94A3B8?logo=openrouter&logoColor=fff)
![Visual Studio Code](https://custom-icon-badges.demolab.com/badge/Visual%20Studio%20Code-0078d7.svg?logo=visualstudiocode&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=github-actions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-121013?logo=github&logoColor=white)
![ReadMe](https://img.shields.io/badge/ReadMe-018EF5?logo=readme&logoColor=fff)


---

### ✨ Key Features

- **📁 Smart Document Analysis:** Automatically extracts content from PDF, Word (.docx), Excel (.xlsx, .xls), and CSV files for AI analysis.
- **🖼️ Vision Capabilities:** Directly analyzes image files (.png, .jpg, .webp) using vision-supported AI models.
- **🤖 Multi-Model Selection:** Dynamically switch between free models (MiniMax, Nemotron, Cohere North, Gemma, etc.) via the sidebar.
- **⚙️ Dynamic System Instructions:** Instantly tailor the AI's personality and behavior via the "System Anweisung" panel.
- **📜 Local History:** All chat history is saved in the browser's storage; sessions can be renamed or managed.
- **🎨 Glassmorphism Design:** A modern, transparent premium UI designed entirely with Vanilla CSS.
- **🔒 Secure Data Workflow:** The API key stays server-side only (locally in `server/.env`, in production as a server-side secret — Vercel/Cloudflare). It never reaches the browser; requests go through a secure proxy.
- **🐳 Cloud Ready:** Frontend on GitHub Pages, secure proxy on Vercel — accessible 24/7.

---

### 🛠️ Tech Stack

- **Frontend:** [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org) (TSX), HTML5, Vanilla CSS3.
- **Backend:** [Node.js](https://nodejs.org), [Express.js](https://expressjs.com), Fetch API (native), CORS, dotenv.
- **File Processing:** [pdfjs-dist](https://mozilla.github.io/pdf.js/) (PDF), [xlsx](https://sheetjs.com) (Excel), [mammoth](https://github.com/mwilliamson/mammoth.js) (Word).
- **API Integration:** [OpenRouter AI API](https://openrouter.ai).
- **DevOps & Deployment:** Vercel (serverless proxy), GitHub Pages, GitHub Actions (CI/CD), Docker.
- **UI & Markdown:** [React Markdown](https://github.com/remarkjs/react-markdown), [Highlight.js](https://highlightjs.org).

---

### 🧭 Usage Guide and Tips

**GoAI - ChatLab** is designed to maximize the interaction between user and AI:

*   **Dynamic Chat Experience:** Start chats instantly by selecting the most suitable model for any task (coding, creative writing, data analysis).
*   **Contextual Document Analysis:** Introduce your documents or images to the AI to allow for in-depth data analysis.
*   **Customizable AI Identity:** Use the "System Anweisung" panel to configure your assistant's expertise and speaking style.
*   **Independent Data Security:** All data traffic is managed through a secure server-side proxy, ensuring API key security and fast document processing.

**Tips:**
- **System Prompt:** Set how the AI should behave in the sidebar (e.g., "Give short and concise answers").
- **File Upload:** You can upload files by clicking the paperclip icon or by dragging and dropping. Multiple files can be sent at once.
- **Stopping (Stop):** During long responses, you can interrupt the flow immediately by using the "Stop" button.

---

### 🚀 Installation

#### 1. Server Side (Backend)
```bash
cd server
npm install
```
Create your `server/.env` file and add your API key:
`OPENROUTER_API_KEY=your_openrouter_key`

Start the server:
```bash
node server.js
```

#### 2. Client Side (Frontend)
In a new terminal:
```bash
npm install
npm start
```

---

### 📂 File Structure

```bash
react-ai/
├── api/                # Vercel serverless proxy (Node.js, /chat)
│   └── chat.mjs        # OpenRouter proxy + :free model guard (+ /health)
├── worker/             # Cloudflare Worker (optional proxy)
│   └── worker.js       # :free model + max_price 0 guard (+ /health)
├── vercel.json         # /chat -> /api/chat rewrite
├── server/             # Node.js Proxy Server (local dev)
│   ├── server.js       # Main server file (+ /health healthcheck)
│   └── .env            # API Key configuration
├── src/                # React Frontend (TypeScript)
│   ├── aiService/      # API service and file processing (aiService.ts, fileParser.ts)
│   ├── Components/     # React components (ChatBox.tsx, Header, InputArea, SettingsPanel)
│   ├── App.tsx         # Main application logic
│   ├── types.ts        # Shared TypeScript type definitions
│   └── theme.css       # Central modern design file
├── tsconfig.json       # TypeScript compiler configuration
└── README.md
```

---

### 📄 License
This project is protected under the [MIT](LICENSE) license.

**Developed by:** [Onur Gökhan Bicer]
**Version:** 1.3.0 (TypeScript Migration)





# =============================================================================


# =============================================================================





# 🌟 Vista.Core — Multi-Tenant CRM & Local AI SaaS Backend

[![Vista CI/CD](https://github.com/Goekss/Vista.Core/actions/workflows/azure-ghactions.yml/badge.svg)](https://github.com/Goekss/Vista.Core/actions/workflows/azure-ghactions.yml)
![.NET 9](https://img.shields.io/badge/.NET-9.0-512BD4?logo=dotnet&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Clean%20%26%20Multi--Tenant-green)
![Security](https://img.shields.io/badge/Security-Strict%20Tenant%20Filter%20%2B%202FA-red)
![AI Assistant](https://img.shields.io/badge/AI-Semantic%20Kernel%20%2B%20Ollama-blue)

---

## ☁️ Azure Deployment (CI/CD)

Das Projekt wird automatisiert auf eine **Azure Ubuntu VM** deployed — GitHub Actions baut, pusht nach GHCR und startet die Container per SSH:

```mermaid
flowchart LR
    PUSH["Push to main"] --> CI["GitHub Actions<br/>Build & Test"]
    CI --> DOCKER["Docker Build & Push<br/>ghcr.io/goekss/vista-core"]
    DOCKER --> VM["Azure Ubuntu VM<br/>docker compose up -d"]
```

| # | Job | Aufgabe |
|---|-----|---------|
| 1 | `build-and-test` | `dotnet restore` / `build` / `test` |
| 2 | `build-and-push` | Docker-Image nach GHCR pushen |
| 3 | `deploy` | `docker-compose.azure.yml` per SCP/SSH auf die VM |

**Benötigte Secrets:** `AZURE_VM_HOST`, `AZURE_VM_USER`, `AZURE_VM_SSH_KEY`, `GHCR_PAT` · Workflow: [azure-ghactions.yml](.github/workflows/azure-ghactions.yml)

**Sprache auswählen / Dil Seçin / Choose Language:**  
[🇩🇪 Deutsch](#-deutsch) &nbsp;•&nbsp; [🇹🇷 Türkçe](#-türkçe) &nbsp;•&nbsp; [🇬🇧 English](#-english)

---

<a id="-deutsch"></a>
## 🇩🇪 Deutsch

**Vista.Core** ist ein mandantenfähiges (Multi-Tenant) **CRM- und SaaS-Backend** für kleine und mittlere Unternehmen (KMU) auf Basis von **.NET 9 Web API**. Es ermöglicht die Verwaltung von Kunden, Projekten, Support-Tickets, Echtzeit-Kommunikation und Zahlungsabläufen.  
Besonderes Alleinstellungsmerkmal ist **ViKa**, ein DSGVO-konformer, vollständig **lokal laufender KI-Assistent (RAG)**, der sensible Unternehmensdaten niemals an externe Cloud-Anbieter (wie OpenAI) überträgt.

---

### 🎯 Geschäftsnutzen & Kernziel
Viele bestehende CRM-Systeme leiten Unternehmensdaten an Drittanbieter-Clouds weiter. In regulierten Branchen (Banken, Versicherungen, Recht) stellt dies ein erhebliches Sicherheits- und Compliance-Risiko dar.

**Vista.Core löst dieses Problem durch zwei fundamentale Architekturprinzipien:**
1. **Strikte Mandantenisolierung:** Daten verschiedener Unternehmen sind auf Datenbankebene vollständig getrennt; ein Mandant kann niemals die Daten eines anderen Mandanten einsehen.
2. **100% Lokale KI (ViKa):** RAG (Retrieval-Augmented Generation) läuft autark über lokale Ollama- und Vektor-Container.

---

### 🏗️ Architekturübersicht

```mermaid
flowchart TD
    subgraph ClientLayer["Client-Schicht"]
        FE["React 19 Frontend<br/>(Vite + Tailwind)"]
        SWAGGER["Swagger UI<br/>(OpenAPI Test)"]
    end

    subgraph ApiGateway["API & Sicherheit (.NET 9)"]
        AUTH["JWT Bearer + 2FA Verify"]
        MW["Exception & Logging Middleware"]
        HUB["SignalR Hubs (Chat & Benachrichtigung)"]
        CTRL["REST Controllers"]
    end

    subgraph CoreLayer["Geschäftslogik & Services"]
        SERVICES["Kunde, Ticket, Projekt, Auth Services"]
        VIKA["ViKa AI Engine<br/>(Semantic Kernel 1.x)"]
        PLUGINS["Live SQL Plugins<br/>(KundePlugin, TicketPlugin, ProjektPlugin)"]
    end

    subgraph DataLayer["Daten & Mandanten-Isolation"]
        EF["AppDbContext<br/>(Global HasQueryFilter via MandantId)"]
        MSSQL[("SQL Server 2022")]
        REDIS[("Redis 7 Cache<br/>(2FA & Session)")]
        QDRANT[("Qdrant Vector DB<br/>(RAG Wissensbasis)")]
        OLLAMA["Ollama LLM<br/>(llama3.2:3b + nomic-embed-text)"]
    end

    FE -->|REST / HTTPS| AUTH
    SWAGGER -->|REST / HTTPS| AUTH
    AUTH --> MW --> CTRL
    FE -->|WebSockets| HUB
    CTRL --> SERVICES
    CTRL --> VIKA
    VIKA --> PLUGINS
    SERVICES --> EF
    PLUGINS --> EF
    EF --> MSSQL
    SERVICES --> REDIS
    VIKA --> QDRANT
    VIKA --> OLLAMA
```

---

### 📂 Projektstruktur (Clean Architecture)

```text
Vista.Core/
├── Controllers/              # REST Endpunkte (Kunde, Ticket, Auth, Chat, VikaAdmin etc.)
├── Services/                 # Geschäftslogik
│   ├── ChatBot/              # ViKa AI Assistent, RAG Suche, Input/Output Filter
│   ├── JwtService.cs         # Token-Generierung & Refresh Token Rotation
│   ├── ZweiFaktorService.cs  # Redis-basiertes 2FA OTP Management
│   ├── FileStorageService.cs # Sicherer Dateiupload mit Path-Traversal-Schutz
│   └── EmailService.cs       # Vorlagenbasierter E-Mail- & 2FA-Service
├── Data/                     # Datenzugriffsschicht
│   ├── AppDbContext.cs       # EF Core DbContext & Strikter Mandanten-Query-Filter
│   └── DataSeeder.cs         # Automatische Initialisierung von Admin & Demo-Daten
├── Models/                   # Entitäten (Basis- & Mandantenmodelle)
├── Plugins/                  # Semantic Kernel Plugins (Live SQL Datenbank-Abfragen)
├── Hubs/                     # SignalR Hubs (ChatHub, VikaChatBotHub, BenachrichtigungHub)
├── DTOs/                     # Request- & Response-Objekte
├── Validators/               # FluentValidation Validierungsregeln
└── Program.cs                # DI-Container, Middleware Pipeline & Konfiguration
```

---

### 🛡️ Mandantenisolierung auf AppDbContext-Ebene

Die Datensicherheit wird nicht durch fehleranfällige manuelle Controller-Prüfungen geregelt, sondern direkt im ORM (`AppDbContext`):

```csharp
// AppDbContext.cs
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    base.OnModelCreating(modelBuilder);

    foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                 .Where(t => typeof(MandantEntity).IsAssignableFrom(t.ClrType)))
    {
        modelBuilder.Entity(entityType.ClrType).HasQueryFilter(
            e => _currentMandantId != null && EF.Property<Guid>(e, "MandantId") == _currentMandantId);
    }
}
```
* **Garantie:** Bei jeder Datenbankabfrage (`_db.Kunden.ToListAsync()`) fügt EF Core automatisch `WHERE MandantId = '...'` ein.
* Ohne gültigen MandantId-Claim liefert das System **0 Datensätze** zurück; Datenlecks sind ausgeschlossen.

---

### 🔄 Ablaufbeispiel: Kundenerstellung (Customer Creation Flow)

```text
[1. Client-Anfrage]
  POST /api/Kunde  |  Header: Authorization: Bearer <JWT_TOKEN>
  Body: { "unternehmen": "TechBank AG", "email": "info@techbank.de" }
          │
          ▼
[2. Auth-Middleware]
  JWT wird validiert ➔ "MandantId"-Claim wird aus dem Token extrahiert.
          │
          ▼
[3. FluentValidation]
  KundeRequestDtoValidator prüft Format & Pflichtfelder.
          │
          ▼
[4. Controller]
  MandantId wird zugewiesen: kunde.MandantId = mandantId.Value;
          │
          ▼
[5. AppDbContext]
  Entität wird in Microsoft SQL Server gespeichert.
          │
          ▼
[6. Künftige Leseabfragen]
  Global Query Filter garantiert, dass nur dieser Mandant die Daten abrufen kann.
```

---

### 🚀 Schnellstart (Docker)

```bash
git clone https://github.com/Goekss/Vista.Core.git
cd Vista.Core
cp .env.example .env
docker compose up -d --build
```

* **Swagger UI:** `http://localhost:8080/swagger`
* **Standard-Zugangsdaten:** E-Mail: `admin@vista.local` | Passwort: `Test123!` | Rolle: `SuperAdmin`

---

### ☁️ Deployment (Azure VM)

1. **Voraussetzung:** Eine Azure Ubuntu-VM mit installiertem Docker.
2. **GitHub Secrets** hinterlegen: `AZURE_VM_HOST`, `AZURE_VM_USER`, `AZURE_VM_SSH_KEY`, `GHCR_PAT`.
3. **Einmalig auf der VM:**
   ```bash
   sudo mkdir -p /opt/vista
   sudo nano /opt/vista/.env   # JWT_KEY, MSSQL_SA_PASSWORD, SMTP_*, CONNECTION_STRINGS__DEFAULT, FRONTEND_ORIGIN
   ```
4. **Deploy:** Push auf `main` oder manuell über „Run workflow" (Actions).
   - Standard: API + MSSQL + Redis → `docker compose -f docker-compose.azure.yml up -d`
   - Mit KI (Ollama + Qdrant) → `docker compose -f docker-compose.azure.yml --profile ai up -d`

*Workflow:* [`.github/workflows/azure-ghactions.yml`](.github/workflows/azure-ghactions.yml) · *Compose:* [`docker-compose.azure.yml`](docker-compose.azure.yml)

---

### 🧪 6 Sicherheits- & Isolationstests (xUnit)

```bash
dotnet test Vista.Tests/Vista.Tests.csproj
```
* ✅ **Test 1:** Mandanten-Isolation bei Listenabfragen (`GetAll`).
* ✅ **Test 2:** Zugriff auf fremde Datensatz-IDs liefert `404 Not Found`.
* ✅ **Test 3:** Fremde Entitäten können weder geändert noch gelöscht werden (`PUT`/`DELETE` ➔ `404`).
* ✅ **Test 4:** Anonyme Abfragen ohne Claim liefern 0 Datensätze.
* ✅ **Test 5:** 2FA-Validierung und JWT-Session-Generierung.
* ✅ **Test 6:** Rollenbasierte Zugriffsbeschränkungen (`NurLesen` Schreibschutz).

---

### 💻 Technologie-Stack

| Schicht | Technologie |
| :--- | :--- |
| **Backend** | .NET 9 · ASP.NET Core Web API · C# 13 |
| **Datenbank & ORM** | Microsoft SQL Server 2022 · Entity Framework Core 9 |
| **Identität & Sicherheit** | ASP.NET Core Identity · JWT · 2FA (Redis OTP) |
| **Echtzeit** | SignalR (Chat & Benachrichtigungen) |
| **KI-Assistent (RAG)** | Semantic Kernel 1.x · Kernel Memory · Ollama (`llama3.2:3b`, `nomic-embed-text`) · Qdrant |
| **Validierung & Logging** | FluentValidation · Serilog |
| **Testing & DevOps** | xUnit · Docker Compose · GitHub Actions CI/CD |

> [!NOTE]
> **💳 Zahlungs- und Transaktionsverwaltung (Microservice Roadmap):**  
> Bank-/IBAN-Verwaltung, Checkout-Prozesse, Zahlungsbestätigungen und Transaktions-Tracking sind derzeit vom Core-Backend entkoppelt. Diese Module werden als eigenständiger **Payment-Microservice** mit Fokus auf Skalierbarkeit und PCI-DSS-Konformität realisiert.

---

### 📌 Projekt-Status

Dies ist ein persönliches Projekt zu Demonstrationszwecken. Der Quellcode kann von jedem frei eingesehen, geklont oder heruntergeladen werden.

---

<a id="-türkçe"></a>
## 🇹🇷 Türkçe

**Vista.Core**, küçük ve orta ölçekli işletmeler (KOBİ'ler) için geliştirilmiş, kurumsal veri gizliliğini (GDPR / KVKK) merkeze alan **çok kiracılı (multi-tenant) CRM & SaaS Backend** çözümüdür.  
Müşteri, proje, destek bileti (ticket), gerçek zamanlı iletişim ve abonelik süreçlerini yönetirken; şirket içi verilerini **hiçbir dış bulut sağlayıcısına (OpenAI vb.) sızdırmadan**, tamamen yerel sunucuda çalışan **ViKa AI (RAG)** asistanı ile güçlendirir.

---

### 🎯 İş Değeri ve Problem Çözümü
Piyasadaki birçok CRM çözümü, müşteri verilerini üçüncü taraf yapay zeka bulutlarına gönderir. Bankacılık, sigortacılık, sağlık ve hukuk gibi regülasyona tabi sektörlerde bu durum kritik bir veri güvenliği ve uyumluluk ihlalidir.

**Vista.Core, bu problemi iki temel mimari kural ile çözer:**
1. **Mutlak Kiracı İzolasyonu:** Her firmanın verisi veritabanı seviyesinde ayrıştırılır; bir firmanın kullanıcısı diğer firmanın verisine asla erişemez veya değiştiremez.
2. **%100 Yerel Yapay Zeka (ViKa):** Şirket verileri üzerinde semantik arama (RAG) yapan AI modeli, tamamen yerel Ollama ve vektör container'ları üzerinde çalışır.

---

### 🏗️ Mimari Genel Bakış

```mermaid
flowchart TD
    subgraph ClientLayer["İstemci Katmanı"]
        FE["React 19 Frontend<br/>(Vite + Tailwind)"]
        SWAGGER["Swagger UI<br/>(OpenAPI Test)"]
    end

    subgraph ApiGateway["API & Güvenlik (.NET 9)"]
        AUTH["JWT Bearer + 2FA Doğrulama"]
        MW["Hata & Loglama Middleware"]
        HUB["SignalR Hub'ları (Chat & Bildirim)"]
        CTRL["REST Controller'lar"]
    end

    subgraph CoreLayer["İş Mantığı & Servisler"]
        SERVICES["Müşteri, Destek, Proje, Kimlik Servisleri"]
        VIKA["ViKa AI Motoru<br/>(Semantic Kernel 1.x)"]
        PLUGINS["Canlı SQL Eklentileri<br/>(KundePlugin, TicketPlugin, ProjektPlugin)"]
    end

    subgraph DataLayer["Veri & Kiracı İzolasyonu"]
        EF["AppDbContext<br/>(MandantId ile Global HasQueryFilter)"]
        MSSQL[("SQL Server 2022")]
        REDIS[("Redis 7 Cache<br/>(2FA & Oturum)")]
        QDRANT[("Qdrant Vektör DB<br/>(RAG Bilgi Bankası)")]
        OLLAMA["Ollama LLM<br/>(llama3.2:3b + nomic-embed-text)"]
    end

    FE -->|REST / HTTPS| AUTH
    SWAGGER -->|REST / HTTPS| AUTH
    AUTH --> MW --> CTRL
    FE -->|WebSockets| HUB
    CTRL --> SERVICES
    CTRL --> VIKA
    VIKA --> PLUGINS
    SERVICES --> EF
    PLUGINS --> EF
    EF --> MSSQL
    SERVICES --> REDIS
    VIKA --> QDRANT
    VIKA --> OLLAMA
```

---

### 📂 Proje Dizin Yapısı (Clean Architecture)

```text
Vista.Core/
├── Controllers/              # REST API Endpoint'leri (Kunde, Ticket, Auth, Chat, VikaAdmin vb.)
├── Services/                 # İş Mantığı Servisleri
│   ├── ChatBot/              # ViKa AI Asistanı, RAG Arama, Chat Giriş/Çıkış Filtreleri
│   ├── JwtService.cs         # Token üretimi ve Refresh Token rotasyonu
│   ├── ZweiFaktorService.cs  # Redis destekli 2FA OTP yönetimi
│   ├── FileStorageService.cs # Güvenli dosya yükleme (Path traversal korumalı)
│   └── EmailService.cs       # Şablonlu bildirim & 2FA e-posta servisi
├── Data/                     # Veri Erişim Katmanı
│   ├── AppDbContext.cs       # EF Core DbContext & Global Çok Kiracılı Query Filter
│   └── DataSeeder.cs         # Varsayılan admin, demo kiracı ve örnek veri tohumlama
├── Models/                   # Entity Modelleri (Temel ve Kiracı Modelleri)
├── Plugins/                  # Semantic Kernel Eklentileri (Canlı SQL sorgu araçları)
├── Hubs/                     # Gerçek zamanlı SignalR Hub'ları (ChatHub, VikaChatBotHub, BenachrichtigungHub)
├── DTOs/                     # İstek ve yanıt veri transfer nesneleri (Request/Response DTOs)
├── Validators/               # FluentValidation kural sınıfları
└── Program.cs                # DI Container, Middleware Pipeline ve Konfigürasyon
```

---

### 🛡️ AppDbContext Seviyesinde Kiracı İzolasyonu

Vista.Core'da kiracı güvenliği **asla controller seviyesindeki manuel `if` kontrollerine bırakılmaz**. Güvenlik, doğrudan ORM (`AppDbContext`) seviyesinde garanti edilir:

```csharp
// AppDbContext.cs
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    base.OnModelCreating(modelBuilder);

    foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                 .Where(t => typeof(MandantEntity).IsAssignableFrom(t.ClrType)))
    {
        modelBuilder.Entity(entityType.ClrType).HasQueryFilter(
            e => _currentMandantId != null && EF.Property<Guid>(e, "MandantId") == _currentMandantId);
    }
}
```
* **Garanti:** Kullanıcı bir SQL sorgusu attığında (`_db.Kunden.ToListAsync()`), EF Core arka planda otomatik olarak `WHERE MandantId = '...'` filtresini enjekte eder.
* Token taşımayan veya MandantId claim'i bulunmayan bir istek atılırsa, sistem matematiksel olarak **0 kayıt** döner; kiracılar arası veri sızıntısı engellenir.

---

### 🔄 Müşteri Oluşturma Akışı (Customer Creation Flow)

```text
[1. İstemci İsteği]
  POST /api/Kunde  |  Header: Authorization: Bearer <JWT_TOKEN>
  Body: { "unternehmen": "TechBank AG", "email": "info@techbank.de" }
          │
          ▼
[2. Kimlik Doğrulama Middleware]
  JWT çözülür ➔ ClaimsPrincipal içerisinden "MandantId" çıkarılır.
          │
          ▼
[3. FluentValidation]
  KundeRequestDtoValidator çalışır (Format ve zorunlu alanlar denetlenir).
          │
          ▼
[4. Controller]
  Aktif kullanıcının MandantId'si atanır: kunde.MandantId = mandantId.Value;
          │
          ▼
[5. AppDbContext]
  Kayıt Microsoft SQL Server veritabanına yazılır.
          │
          ▼
[6. Sonraki Okuma İstekleri]
  Global Query Filter sayesinde sadece ilgili kiracı bu kaydı okuyabilir.
```

---

### 🚀 Hızlı Başlangıç (Docker)

```bash
git clone https://github.com/Goekss/Vista.Core.git
cd Vista.Core
cp .env.example .env
docker compose up -d --build
```

* **Swagger API UI:** `http://localhost:8080/swagger`
* **Varsayılan Test Hesabı:** E-posta: `admin@vista.local` | Şifre: `Test123!` | Rol: `SuperAdmin`

---

### ☁️ Dağıtım / Deployment (Azure VM)

1. **Ön koşul:** Docker kurulu bir Azure Ubuntu VM.
2. **GitHub Secrets** ekle: `AZURE_VM_HOST`, `AZURE_VM_USER`, `AZURE_VM_SSH_KEY`, `GHCR_PAT`.
3. **VM'de bir kez:**
   ```bash
   sudo mkdir -p /opt/vista
   sudo nano /opt/vista/.env   # JWT_KEY, MSSQL_SA_PASSWORD, SMTP_*, CONNECTION_STRINGS__DEFAULT, FRONTEND_ORIGIN
   ```
4. **Deploy:** `main`'e push et veya Actions'ta "Run workflow" ile tetikle.
   - Varsayılan: API + MSSQL + Redis → `docker compose -f docker-compose.azure.yml up -d`
   - AI dahil (Ollama + Qdrant) → `docker compose -f docker-compose.azure.yml --profile ai up -d`

*Workflow:* [`.github/workflows/azure-ghactions.yml`](.github/workflows/azure-ghactions.yml) · *Compose:* [`docker-compose.azure.yml`](docker-compose.azure.yml)

---

### 🧪 6 Adet Güvenlik ve İzolasyon Testi (xUnit)

```bash
dotnet test Vista.Tests/Vista.Tests.csproj
```
* ✅ **Test 1:** Liste sorgusunda kiracı veri izolasyonu (`GetAll`).
* ✅ **Test 2:** Doğrudan ID ile başka kiracının verisine erişim engeli (`GetById` ➔ `404`).
* ✅ **Test 3:** Çapraz kiracı güncelleme ve silme engeli (`PUT`/`DELETE` ➔ `404`).
* ✅ **Test 4:** Token taşımayan anonim/filtresiz isteklerde 0 kayıt dönmesi.
* ✅ **Test 5:** 2FA doğrulama ve JWT oturum üretim akışı.
* ✅ **Test 6:** `NurLesen` (Salt Okunur) rolünün veri değiştirme kısıtlaması.

---

### 💻 Teknoloji Yığını (Tech Stack)

| Katman | Teknoloji |
| :--- | :--- |
| **Backend** | .NET 9 · ASP.NET Core Web API · C# 13 |
| **Veritabanı & ORM** | Microsoft SQL Server 2022 · Entity Framework Core 9 |
| **Kimlik & Güvenlik** | ASP.NET Core Identity · JWT · 2FA (Redis OTP) |
| **Gerçek Zamanlı** | SignalR (Chat & Bildirimler) |
| **Yapay Zeka (AI/RAG)** | Semantic Kernel 1.x · Kernel Memory · Ollama (`llama3.2:3b`, `nomic-embed-text`) · Qdrant |
| **Doğrulama & Günlük** | FluentValidation · Serilog |
| **Test & DevOps** | xUnit · Docker Compose · GitHub Actions CI/CD |

> [!NOTE]
> **💳 Ödeme ve İşlem Yönetimi (Payment Microservice):**  
> Banka/IBAN yönetimi, ödeme başlatma (checkout), işlem onayı ve dekont/transaksiyon takibi gibi finansal işlevler mevcut çekirdek API'ye dahil edilmemiştir. Bu yapı, yüksek güvenlik ve PCI-DSS uyumluluğu gözetilerek bağımsız bir **Ödeme ve Finans Mikroservisi (Payment Microservice)** olarak geliştirilip sisteme entegre edilecektir.

---

### 📌 Proje Durumu

Bu çalışma kişisel bir vitrin ve geliştirme projesidir; lisans kısıtlaması bulunmamaktadır, dileyen herkes projeyi inceleyebilir veya indirebilir.

---

<a id="-english"></a>
## 🇬🇧 English

**Vista.Core** is an enterprise-grade multi-tenant **CRM and SaaS backend** engineered for small and medium-sized enterprises (SMEs) running on **.NET 9 Web API**. It manages customers, projects, support tickets, real-time messaging, and subscription workflows.  
Its hallmark feature is **ViKa**, a GDPR-compliant, **fully offline AI assistant (RAG)** that never sends confidential business data to external cloud providers (such as OpenAI).

---

### 🎯 Business Value & Core Objective
Standard SaaS CRMs often stream confidential records to third-party AI clouds. In regulated industries (banking, insurance, healthcare, legal), this represents a critical security and compliance violation.

**Vista.Core eliminates this risk with two core architectural pillars:**
1. **Strict Tenant Isolation:** Data isolation is enforced at the database layer; Tenant A can never view or modify Tenant B's data.
2. **100% On-Premise AI (ViKa):** RAG (Retrieval-Augmented Generation) queries execute locally against self-hosted Ollama and vector containers.

---

### 🏗️ Architecture Overview

```mermaid
flowchart TD
    subgraph ClientLayer["Client Layer"]
        FE["React 19 Frontend<br/>(Vite + Tailwind)"]
        SWAGGER["Swagger UI<br/>(OpenAPI Test)"]
    end

    subgraph ApiGateway["API & Security (.NET 9)"]
        AUTH["JWT Bearer + 2FA Verify"]
        MW["Exception & Logging Middleware"]
        HUB["SignalR Hubs (Chat & Notifications)"]
        CTRL["REST Controllers"]
    end

    subgraph CoreLayer["Business Logic & Services"]
        SERVICES["Customer, Ticket, Project, Auth Services"]
        VIKA["ViKa AI Engine<br/>(Semantic Kernel 1.x)"]
        PLUGINS["Live SQL Plugins<br/>(KundePlugin, TicketPlugin, ProjektPlugin)"]
    end

    subgraph DataLayer["Data & Tenant Isolation"]
        EF["AppDbContext<br/>(Global HasQueryFilter via MandantId)"]
        MSSQL[("SQL Server 2022")]
        REDIS[("Redis 7 Cache<br/>(2FA & Session)")]
        QDRANT[("Qdrant Vector DB<br/>(RAG Knowledge Base)")]
        OLLAMA["Ollama LLM<br/>(llama3.2:3b + nomic-embed-text)"]
    end

    FE -->|REST / HTTPS| AUTH
    SWAGGER -->|REST / HTTPS| AUTH
    AUTH --> MW --> CTRL
    FE -->|WebSockets| HUB
    CTRL --> SERVICES
    CTRL --> VIKA
    VIKA --> PLUGINS
    SERVICES --> EF
    PLUGINS --> EF
    EF --> MSSQL
    SERVICES --> REDIS
    VIKA --> QDRANT
    VIKA --> OLLAMA
```

---

### 📂 Clean Architecture Project Structure

```text
Vista.Core/
├── Controllers/              # REST Endpoints (Customer, Ticket, Auth, Chat, VikaAdmin etc.)
├── Services/                 # Core Business Services
│   ├── ChatBot/              # ViKa AI Assistant, RAG Engine, Input/Output Filters
│   ├── JwtService.cs         # JWT Generation & Refresh Token Rotation
│   ├── ZweiFaktorService.cs  # Redis-backed 2FA OTP Service
│   ├── FileStorageService.cs # Path-traversal-safe file upload engine
│   └── EmailService.cs       # Templated notification & 2FA email service
├── Data/                     # Data Access Layer
│   ├── AppDbContext.cs       # EF Core DbContext & Global Multi-Tenant Query Filter
│   └── DataSeeder.cs         # Automated seed of Admin, Demo Tenant & Sample Data
├── Models/                   # Domain Entities (Base & Tenant Entities)
├── Plugins/                  # Semantic Kernel Plugins (Live SQL Database Tooling)
├── Hubs/                     # SignalR Real-Time Hubs (ChatHub, VikaChatBotHub, NotificationHub)
├── DTOs/                     # Request & Response Data Transfer Objects
├── Validators/               # FluentValidation Rules
└── Program.cs                # DI Container, Middleware Pipeline & Configuration
```

---

### 🛡️ AppDbContext-Level Tenant Isolation

Data isolation is never delegated to fragile manual `if` checks in controllers. It is enforced globally in the ORM (`AppDbContext`):

```csharp
// AppDbContext.cs
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    base.OnModelCreating(modelBuilder);

    foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                 .Where(t => typeof(MandantEntity).IsAssignableFrom(t.ClrType)))
    {
        modelBuilder.Entity(entityType.ClrType).HasQueryFilter(
            e => _currentMandantId != null && EF.Property<Guid>(e, "MandantId") == _currentMandantId);
    }
}
```
* **Guarantee:** Every LINQ query (`_db.Kunden.ToListAsync()`) automatically executes with `WHERE MandantId = '...'`.
* Unauthenticated requests or missing claims return **0 records**, mathematically preventing cross-tenant data leaks.

---

### 🔄 Customer Creation Flow

```text
[1. Client Request]
  POST /api/Kunde  |  Header: Authorization: Bearer <JWT_TOKEN>
  Body: { "unternehmen": "TechBank AG", "email": "info@techbank.de" }
          │
          ▼
[2. Authentication Middleware]
  JWT is decoded ➔ "MandantId" claim is extracted from user identity.
          │
          ▼
[3. FluentValidation]
  KundeRequestDtoValidator validates required fields and formats.
          │
          ▼
[4. Controller]
  MandantId is assigned: kunde.MandantId = mandantId.Value;
          │
          ▼
[5. AppDbContext]
  Entity is saved to Microsoft SQL Server.
          │
          ▼
[6. Subsequent Queries]
  Global Query Filter ensures only the creator tenant can read the customer.
```

---

### 🚀 Quick Start (Docker)

```bash
git clone https://github.com/Goekss/Vista.Core.git
cd Vista.Core
cp .env.example .env
docker compose up -d --build
```

* **Swagger UI:** `http://localhost:8080/swagger`
* **Default Credentials:** Email: `admin@vista.local` | Password: `Test123!` | Role: `SuperAdmin`

---

### ☁️ Deployment (Azure VM)

1. **Prerequisite:** An Azure Ubuntu VM with Docker installed.
2. **Add GitHub Secrets:** `AZURE_VM_HOST`, `AZURE_VM_USER`, `AZURE_VM_SSH_KEY`, `GHCR_PAT`.
3. **One-time VM setup:**
   ```bash
   sudo mkdir -p /opt/vista
   sudo nano /opt/vista/.env   # JWT_KEY, MSSQL_SA_PASSWORD, SMTP_*, CONNECTION_STRINGS__DEFAULT, FRONTEND_ORIGIN
   ```
4. **Deploy:** Push to `main` or trigger manually via "Run workflow" (Actions).
   - Default: API + MSSQL + Redis → `docker compose -f docker-compose.azure.yml up -d`
   - Include AI (Ollama + Qdrant) → `docker compose -f docker-compose.azure.yml --profile ai up -d`

*Workflow:* [`.github/workflows/azure-ghactions.yml`](.github/workflows/azure-ghactions.yml) · *Compose:* [`docker-compose.azure.yml`](docker-compose.azure.yml)

---

### 🧪 6 Security & Isolation Tests (xUnit)

```bash
dotnet test Vista.Tests/Vista.Tests.csproj
```
* ✅ **Test 1:** List query tenant data isolation (`GetAll`).
* ✅ **Test 2:** Direct ID query for another tenant's entity returns `404 Not Found`.
* ✅ **Test 3:** Cross-tenant updates and deletions are strictly blocked (`PUT`/`DELETE` ➔ `404`).
* ✅ **Test 4:** Anonymous/claimless queries return zero records.
* ✅ **Test 5:** 2FA validation and JWT session generation flow.
* ✅ **Test 6:** Role-based access control enforcement (`NurLesen` read-only restriction).

---

### 💻 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | .NET 9 · ASP.NET Core Web API · C# 13 |
| **Database & ORM** | Microsoft SQL Server 2022 · Entity Framework Core 9 |
| **Identity & Security** | ASP.NET Core Identity · JWT · 2FA (Redis OTP) |
| **Real-Time** | SignalR (Chat & Notifications) |
| **AI Assistant (RAG)** | Semantic Kernel 1.x · Kernel Memory · Ollama (`llama3.2:3b`, `nomic-embed-text`) · Qdrant |
| **Validation & Logging** | FluentValidation · Serilog |
| **Testing & DevOps** | xUnit · Docker Compose · GitHub Actions CI/CD |

> [!NOTE]
> **💳 Payment & Transaction Management (Microservice Roadmap):**  
> Bank/IBAN operations, checkout triggers, payment approvals, and transaction tracking are decoupled from the core API. These capabilities are planned as a dedicated, independent **Payment & Billing Microservice** to ensure high scalability and PCI-DSS compliance.

---

### 📌 Project Status

This is a personal showcase project. Anyone is free to explore, clone, or download the codebase.






# =============================================================================


# =============================================================================




# 🇩🇪 Vista.CoreX (Saas.CoreX) — B2B SaaS-Plattform für KMU

> **🏢 Zielgruppe & Fokus:** **Vista.CoreX ist speziell für kleine und mittlere Unternehmen (KMU)** konzipiert. Es bietet eine schlanke, kosteneffiziente und sofort einsatzbereite All-in-One-Verwaltungsplattform für den DACH-Markt.

[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![SignalR](https://img.shields.io/badge/SignalR-Realtime-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-CoreX--Demo-success?logo=github)](https://goekss.github.io/CoreX-Demo/)
[![License](https://img.shields.io/badge/License-Proprietary-blue.svg)]()

---

## 🌐 Live-Demo (GitHub Pages)

Die interaktive Demo-Version der Benutzeroberfläche kann direkt über folgenden Link aufgerufen werden:

👉 **[https://goekss.github.io/CoreX-Demo/](https://goekss.github.io/CoreX-Demo/)**

> ℹ️ **Hinweis zur Demo:** Diese Live-Demo ist für eine eigenständige Vorschau (Mock / UI-Demonstration) konfiguriert. Um alle Funktionen (2FA per E-Mail, echte SignalR-WebSockets, Datei-Uploads und PDF-Generierung) mit vollem Backend-Umfang zu nutzen, folgen Sie der lokalen Installationsanleitung.

---

## 🎯 Zweck und Funktionsumfang (Für KMU)

Kleine und mittlere Unternehmen benötigen oft keine überdimensionierten, schwerfälligen Enterprise-ERP-Systeme. **Vista.CoreX** bündelt alle täglichen Kernprozesse in einer einzigen, reaktionsschnellen Weboberfläche:

* **Mandantenfähigkeit (Multi-Tenant):** Strikte Datenisolierung über `X-Mandant-Id`-Header und JWT-Claims.
* **Kunden- & Filialverwaltung:** Kundenstamm, Niederlassungen (`Filiale`) und direkte Ansprechpartner (`Ansprechpartner`).
* **Projekt- & Aufgabenmanagement:** Zuweisung von Mitarbeitern, Meilensteinen, Statusverfolgung und Budgetierung.
* **Support-Ticket-System:** Mehrstufige Tickets, interne Notizen und vollständiger Nachrichtenverlauf.
* **Echtzeit-Kommunikation (Chat):** Integrierter Team- und Raum-Chat auf Basis von SignalR WebSockets inklusive Online-Statusanzeige.
* **Dokumenten- & Berichtswesen (Berichte):** Upload, Download, Versionierung sowie Export nach PDF und CSV.
* **Abonnement & Abrechnung:** Übersichtliche SaaS-Tarife, Nutzungslimits und Zahlungshistorie.
* **Mehrsprachigkeit (i18n):** Vollständige Unterstützung für Deutsch (DE), Englisch (EN), Französisch (FR) und Italienisch (IT).
* **Modernes Design:** Dunkel-/Hellmodus (Dark/Light Mode) und responsive Darstellung für Mobil- und Desktop-Geräte.

---

## 🔗 Backend-Integration (Vista.Core .NET Web API)

Das Frontend arbeitet nahtlos mit dem **Vista.Core** (.NET 8/9 Web API) Backend zusammen:

* **Sicherheit & Authentifizierung:** ASP.NET Core Identity + JWT (In-Memory Access Token) + HttpOnly Cookie (Refresh Token).
* **SignalR Hubs:** `ChatHub` (`/hubs/chat`) und `BenachrichtigungHub` (`/hubs/benachrichtigung`).
* **Fehlerbehandlung:** RFC 7807 Problem Details und Validierungsfehler werden standardisiert als `ApiError` verarbeitet.

### 🔄 Vergleich: Echtes Backend vs. Mock-Demo

| Feature | 🔌 Echtes Backend (`VITE_USE_MOCK=false`) | 🎭 Mock-Demo (`VITE_USE_MOCK=true`) |
|---|---|---|
| **API-Verbindung** | Lokales oder gehostetes REST API (`:8080`) | Lokale Mock-Daten im Browser |
| **Authentifizierung** | Echter E-Mail-2FA-Code & JWT | Simulierte Anmeldung |
| **Live-Chat** | SignalR WebSocket-Verbindung | Lokale Echo-Antworten |
| **Einsatzbereich** | Produktivbetrieb, Staging, End-to-End-Test | Schnelle Präsentationen, GitHub Pages |

---

## 🔐 Authentifizierungsablauf (Auth Flow)

```text
[1. Login-Formular] ──> POST /api/auth/login { email, password }
       │
       ▼ (2FA-Code wird per E-Mail gesendet)
[2. /verify Seite]  ──> POST /api/auth/verify { email, code }
       │
       ▼ (Erfolgreich)
[Access Token]      ──> Nur im Arbeitsspeicher (RAM / In-Memory) gegen XSS
[Refresh Token]     ──> HttpOnly, Secure Cookie (Browser-gesteuert)
       │
       ▼
[Geschützte Routen] ──> Header: Authorization: Bearer <token>
       │
       ▼ (Bei Token-Ablauf - 401 Unauthorized)
[Silent Refresh]    ──> POST /api/auth/refresh ──> Automatische Erneuerung
```

> 📄 Ausführliche Dokumentation: **[Doc/AuthFlow.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/AuthFlow.md)**

---

## 📁 Projektstruktur (Modulare Feature-Architektur)

```text
src/
├── api/                   # REST-API-Services (axiosClient, authApi, kundeApi, benutzerApi etc.)
├── components/            # Modulare & wiederverwendbare Feature-Komponenten
│   ├── benutzer/          # 👤 Benutzer-Module (BenutzerModal, BenutzerViewModal, LockedUsersPanel)
│   ├── chat/              # 💬 Chat-Module (ChatSidebar, ChatMessageItem, ChatInput, chatUtils)
│   ├── dashboard/         # 📊 Dashboard-Widgets (StatCard, ChartCard, RecentTickets, PriorityBreakdown)
│   ├── kunden/            # 🏢 Kunden-Module (KundeModal, AnsprechpartnerModal, KundeProjekteModal)
│   ├── layout/            # 📐 App-Shell (MainLayout, Sidebar, Header, ThemeSettingsPanel)
│   └── shared/            # 🧩 Globale UI-Komponenten (ErrorBoundary, ProtectedRoute, DataTable)
├── hooks/                 # Custom React Hooks (useAuth, useLanguage, usePermission, useSignalR)
├── pages/                 # Schlanke Seiten-Controller (Dashboard, Kunden, Benutzer, Chat, NotFound)
├── styles/                # Modulare CSS-Stylesheets
├── theme.css              # Globales Design-System & CSS-Tokens
├── App.jsx                # Routing & RBAC (Role-Based Access Control)
└── main.jsx               # React-Root & ErrorBoundary-Kapselung
```

> 📄 Ausführliche Strukturübersicht: **[Doc/FileStructure.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/FileStructure.md)**

---

## 🛠️ Installation und Start

```bash
# 1. Repository klonen
git clone https://github.com/Goekss/Vista.CoreX.git
cd Vista.CoreX

# 2. Abhängigkeiten installieren
npm install

# 3. Umgebungsvariablen anlegen
cp .env.example .env

# 4. Entwicklungsserver starten
npm run dev
```

Der Server ist standardmäßig unter `http://localhost:5173` erreichbar.

---

## 🛡️ Sicherheit & Fehlerbehandlung

* **Global Error Boundary:** [ErrorBoundary.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/components/shared/ErrorBoundary.jsx) fängt unerwartete Rendering-Fehler ab und verhindert weiße Bildschirme.
* **404-Seite:** Benutzerfreundliche Seite [NotFound.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/pages/NotFound.jsx) für nicht existierende Routen.
* **OWASP Token-Sicherheit:** Access Token werden niemals im `localStorage` gespeichert; sie verbleiben im RAM mit HttpOnly Silent Refresh.
* **Bereinigte Logs:** Produktionsrelevante Logs enthalten keine sensiblen Benutzer- oder Token-Daten.

---

# 🇹🇷 Vista.CoreX (Saas.CoreX) — KOBİ'ler İçin Kurumsal SaaS Platformu

> **🏢 Hedef Kitle & Odak:** **Aslında bu proje, özellikle Küçük ve Orta Ölçekli Şirketler (KOBİ / KMU) için uygundur.** Ağır ve maliyetli kurumsal ERP sistemlerinin karmaşasından uzak; hızlı, modern ve hepsi-bir-arada bir yönetim altyapısı sunar.

[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![SignalR](https://img.shields.io/badge/SignalR-Realtime-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-CoreX--Demo-success?logo=github)](https://goekss.github.io/CoreX-Demo/)
[![License](https://img.shields.io/badge/License-Proprietary-blue.svg)]()

---

## 🌐 Canlı Demo (Live Demo)

Uygulamanın statik GitHub Pages demosunu aşağıdaki bağlantıdan anında inceleyebilirsiniz:

👉 **[https://goekss.github.io/CoreX-Demo/](https://goekss.github.io/CoreX-Demo/)**

> ℹ️ **Demo Bilgisi:** Canlı demo ortamı bağımsız arayüz önizlemesi (mock / demo) için yapılandırılmıştır. Gerçek backend entegrasyonu ile tüm özellikleri (2FA e-posta onayı, gerçek zamanlı SignalR chat, rapor indirme ve logo yükleme) test etmek için yerel kurulum adımlarını takip ediniz.

---

## 🎯 Proje Amacı ve Kapsamı (KOBİ Odaklı)

Küçük ve orta ölçekli işletmelerin dijitalleşme sürecinde ihtiyaç duyduğu tüm operasyonel fonksiyonlar tek çatı altında toplanmıştır:

* **Çok Kiracılı (Multi-Tenant) Mimari:** `X-Mandant-Id` başlığı ve JWT tabanlı tam kiracı izolasyonu.
* **Müşteri & Şube Yönetimi:** Müşteri portföyü, bağlı şubeler (`Filiale`) ve yetkili iletişim kişileri (`Ansprechpartner`).
* **Proje & Görev Takibi:** Personele atanan projeler, aşamalar, durum güncellemeleri ve teslim takibi.
* **Destek & Bildirim Sistemi (Ticket):** Çok seviyeli destek talepleri, mesajlaşma geçmişi ve iç notlar.
* **Gerçek Zamanlı İletişim (Chat):** SignalR WebSocket altyapısı ile online/offline durumları, genel ve oda bazlı anlık mesajlaşma.
* **Belge & Raporlama (Berichte):** PDF ve CSV dışa aktarımı, belge versiyonlama ve güvenli dosya transferi.
* **SaaS Abonelik & Ödeme:** Paketler, kotalar, abonelik durumları ve ödeme hareketleri.
* **Çok Dilli Altyapı (i18n):** Almanca (DE), İngilizce (EN), Fransızca (FR) ve İtalyanca (IT) tam dil desteği.
* **Karanlık/Aydınlık Tema:** Modern, göz yormayan ve mobil uyumlu CSS değişkenleri tabanlı tema motoru.

---

## 🔗 Backend ile İlişki (Vista.Core .NET API)

Vista.CoreX ön yüzü, **Vista.Core** (.NET 8/9 Web API) backend servisiyle tam entegre çalışacak şekilde tasarlanmıştır:

* **Kimlik Doğrulama:** ASP.NET Core Identity + JWT (Access Token) + HttpOnly Cookie (Refresh Token).
* **Gerçek Zamanlı Hub'lar:** `ChatHub` (`/hubs/chat`) ve `BenachrichtigungHub` (`/hubs/benachrichtigung`).
* **Tenant Ayrımı:** Her istekte çözümlenen kiracı ID'si (`X-Mandant-Id`) backend DbContext filtrelerine otomatik iletilir.
* **Hata Yönetimi:** Backend Problem Details veya Validation formatındaki hatalar standart `ApiError` nesnelerine dönüştürülür.

### 🔄 Gerçek Backend vs. Mock Demo Ayrımı

| Özellik | 🔌 Gerçek Backend Modu (`VITE_USE_MOCK=false`) | 🎭 Mock Demo Modu (`VITE_USE_MOCK=true`) |
|---|---|---|
| **API İletişimi** | `http://localhost:8080/api` veya uzak sunucu | Tarayıcı içi statik mock veriler |
| **Oturum & 2FA** | Gerçek e-posta doğrulama kodu ve JWT token | Simüle edilmiş hızlı giriş |
| **Canlı Chat** | SignalR WebSocket bağlantısı | Simüle edilmiş otomatik mesajlar |
| **Kullanım Alanı** | Geliştirme, Entegrasyon, Canlı Üretim | GitHub Pages, UI/UX sunumları, hızlı test |

---

## 🔐 Kimlik Doğrulama Akışı (Auth Flow)

```text
[Kullanıcı Girişi] ──> POST /api/auth/login
       │
       ▼ (2FA Kodu E-postaya Gönderilir)
[/verify Sayfası] ──> POST /api/auth/verify { email, code }
       │
       ▼ (Başarılı)
[JWT Access Token] ──> RAM (In-Memory) Saklanır (XSS Koruması)
[Refresh Token]    ──> HttpOnly, Secure Cookie (Tarayıcı Yönetir)
       │
       ▼
[Korumalı Rotalar] ──> Header: Authorization: Bearer <token>
       │
       ▼ (Token Süresi Dolduğunda - 401)
[Silent Refresh]   ──> POST /api/auth/refresh ──> Otomatik Token Yenileme
```

> 📄 Detaylı akış şeması, yetkilendirme rolleri (RBAC) ve güvenlik mimarisi için: **[Doc/AuthFlow.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/AuthFlow.md)**

---

## 📁 Proje Dosya Yapısı (Modüler Feature Mimarisi)

```text
src/
├── api/                   # Backend REST API entegrasyon servisleri (axiosClient, authApi, kundeApi...)
├── components/            # Modüler & Yeniden kullanılabilir Feature bileşenleri
│   ├── benutzer/          # 👤 Personel modülleri (BenutzerModal, BenutzerViewModal, LockedUsersPanel)
│   ├── chat/              # 💬 Canlı mesajlaşma (ChatSidebar, ChatMessageItem, ChatInput, chatUtils)
│   ├── dashboard/         # 📊 Dashboard widget'ları (StatCard, ChartCard, RecentTickets, PriorityBreakdown)
│   ├── kunden/            # 🏢 Müşteri modülleri (KundeModal, AnsprechpartnerModal, KundeProjekteModal)
│   ├── layout/            # 📐 Sayfa iskeleti (MainLayout, Sidebar, Header, ThemeSettingsPanel)
│   └── shared/            # 🧩 Ortak bileşenler (ErrorBoundary, ProtectedRoute, DataTable, LoadingSpinner)
├── hooks/                 # Özel React kancaları (useAuth, useLanguage, usePermission, useSignalR)
├── pages/                 # İnce Sayfa Denetleyicileri (Dashboard, Kunden, Benutzer, Chat, NotFound vb.)
├── styles/                # Modüler CSS stil dosyaları
├── theme.css              # Global CSS değişkenleri ve tema sistemi
├── App.jsx                # Rota yönetimi ve rol bazlı erişim denetimi (RBAC)
└── main.jsx               # Kök React montajı ve ErrorBoundary koruması
```

> 📄 Tüm dosya ve modüllerin detaylı açıklamaları için: **[Doc/FileStructure.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/FileStructure.md)**

---

## 🛠️ Kurulum ve Çalıştırma (Setup / Run)

### 1. Gereksinimler
* **Node.js**: v18.0.0 veya üzeri
* **npm**: v9.0.0 veya üzeri
* (Opsiyonel) Çalışan bir **Vista.Core Backend API** servisi (`http://localhost:8080`)

### 2. Kurulum Adımları

```bash
# 1. Depoyu klonlayın
git clone https://github.com/Goekss/Vista.CoreX.git
cd Vista.CoreX

# 2. Bağımlılıkları yükleyin
npm install

# 3. Ortam değişkenlerini hazırlayın
cp .env.example .env

# 4. Geliştirme Sunucusunu Başlatma
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde çalışacaktır.

### 3. Production Derlemesi

```bash
npm run build
npm run preview
```

---

## 🛡️ Güvenlik ve Hata Yönetimi

* **Global Error Boundary:** [ErrorBoundary.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/components/shared/ErrorBoundary.jsx) bileşeni sayesinde render zamanı hatalarında uygulamanın beyaz ekranda kalması (*WSOD*) engellenir, kullanıcıya kurtarma butonları sunulur.
* **404 Sayfası:** Tanımsız veya yetkisiz rotalar için kullanıcı dostu [NotFound.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/pages/NotFound.jsx) sayfası devrededir.
* **OWASP Token Güvenliği:** Access token `localStorage` üzerinde depolanmaz; RAM'de tutulur ve HttpOnly cookie tabanlı silent refresh mekanizması işletilir.
* **Temiz Log Standardı:** Canlı kodda kullanıcı bilgileri, e-posta veya JWT token logları bulunmaz; geliştirici hataları sadece dev modunda şartlı olarak konsola basılır.

---

# 🇬🇧 Vista.CoreX (Saas.CoreX) — Enterprise SaaS Platform for SMEs

> **🏢 Target Audience & Focus:** **Vista.CoreX is specifically designed for Small and Medium-sized Enterprises (SMEs / KMU).** It provides an agile, modern, and cost-effective all-in-one management platform without the complexity and overhead of bulky legacy ERP systems.

[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![SignalR](https://img.shields.io/badge/SignalR-Realtime-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-CoreX--Demo-success?logo=github)](https://goekss.github.io/CoreX-Demo/)
[![License](https://img.shields.io/badge/License-Proprietary-blue.svg)]()

---

## 🌐 Live Demo (GitHub Pages)

Experience the interactive frontend live demo directly at the following link:

👉 **[https://goekss.github.io/CoreX-Demo/](https://goekss.github.io/CoreX-Demo/)**

> ℹ️ **Demo Notice:** This live demo is configured for standalone interface preview (mock data). To test complete end-to-end features (2FA email delivery, real SignalR WebSockets, report generation, and file uploads), follow the local setup instructions below.

---

## 🎯 Purpose and Core Features (SME Focused)

Small and medium-sized enterprises need streamlined, automated operations. **Vista.CoreX** consolidates essential business workflows into a unified, responsive web interface:

* **Multi-Tenant Architecture:** Strict tenant isolation via `X-Mandant-Id` header and validated JWT claims.
* **Customer & Branch Management:** Client database, company branches (`Filiale`), and dedicated contacts (`Ansprechpartner`).
* **Project & Task Tracking:** Personnel assignment, progress milestones, status tracking, and budget control.
* **Support Ticket System:** Multi-tiered ticket ticketing, internal notes, and complete message histories.
* **Real-Time Communication (Chat):** Team and room chat powered by SignalR WebSockets with real-time online status tracking.
* **Documents & Reporting (Berichte):** PDF and CSV export, secure file uploads/downloads, and document versioning.
* **Subscriptions & Billing:** Transparent SaaS tier plans, usage quotas, and payment history.
* **Multi-Language Support (i18n):** Native support for German (DE), English (EN), French (FR), and Italian (IT).
* **Modern Design Engine:** Light and dark theme toggle with CSS custom properties, fully mobile responsive.

---

## 🔗 Backend Relationship (Vista.Core .NET Web API)

The frontend is architected to seamlessly pair with the **Vista.Core** (.NET 8/9 Web API) backend:

* **Authentication:** ASP.NET Core Identity + JWT (In-Memory Access Token) + HttpOnly Cookie (Refresh Token).
* **SignalR Hubs:** `ChatHub` (`/hubs/chat`) and `BenachrichtigungHub` (`/hubs/benachrichtigung`).
* **Multi-Tenancy:** The tenant ID (`X-Mandant-Id`) is dynamically resolved and forwarded to backend DbContext global query filters.
* **Standardized Error Handling:** RFC 7807 Problem Details and model validation errors are translated into localized `ApiError` instances.

### 🔄 Comparison: Real Backend vs. Mock Demo

| Feature | 🔌 Real Backend Mode (`VITE_USE_MOCK=false`) | 🎭 Mock Demo Mode (`VITE_USE_MOCK=true`) |
|---|---|---|
| **API Connection** | Local or remote REST API (`:8080`) | In-browser mock data stores |
| **Authentication** | Real email 2FA verification & JWT | Simulated instant login |
| **Realtime Chat** | Live SignalR WebSocket connections | Simulated local bot responses |
| **Use Case** | Production, Staging, Full Integration Testing | GitHub Pages showcase, UI/UX demo |

---

## 🔐 Authentication & Security Flow (Auth Flow)

```text
[1. User Login]     ──> POST /api/auth/login { email, password }
       │
       ▼ (2FA Code Dispatched via Email)
[2. /verify Screen] ──> POST /api/auth/verify { email, code }
       │
       ▼ (Success)
[Access Token]      ──> Stored strictly In-Memory (RAM) to prevent XSS
[Refresh Token]     ──> HttpOnly, Secure Cookie managed by the browser
       │
       ▼
[Protected Routes]  ──> Header: Authorization: Bearer <token>
       │
       ▼ (Upon Token Expiry - 401 Unauthorized)
[Silent Refresh]    ──> POST /api/auth/refresh ──> Automatic Token Renewal
```

> 📄 Detailed sequence diagram and RBAC architecture: **[Doc/AuthFlow.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/AuthFlow.md)**

---

## 📁 Project Directory Structure (Modular Feature Architecture)

```text
src/
├── api/                   # REST API integration services (axiosClient, authApi, kundeApi, etc.)
├── components/            # Modular & reusable feature components
│   ├── benutzer/          # 👤 User management (BenutzerModal, BenutzerViewModal, LockedUsersPanel)
│   ├── chat/              # 💬 Real-time chat (ChatSidebar, ChatMessageItem, ChatInput, chatUtils)
│   ├── dashboard/         # 📊 Dashboard widgets (StatCard, ChartCard, RecentTickets, PriorityBreakdown)
│   ├── kunden/            # 🏢 Customer modules (KundeModal, AnsprechpartnerModal, KundeProjekteModal)
│   ├── layout/            # 📐 App shell (MainLayout, Sidebar, Header, ThemeSettingsPanel)
│   └── shared/            # 🧩 Global shared UI (ErrorBoundary, ProtectedRoute, DataTable, LoadingSpinner)
├── hooks/                 # Custom React hooks (useAuth, useLanguage, usePermission, useSignalR)
├── pages/                 # Lean page controllers (Dashboard, Kunden, Benutzer, Chat, NotFound)
├── styles/                # Modular stylesheet definitions
├── theme.css              # Global CSS variables & design tokens
├── App.jsx                # Routing layout & RBAC (Role-Based Access Control)
└── main.jsx               # React bootstrap & ErrorBoundary wrapper
```

> 📄 Full architecture blueprint: **[Doc/FileStructure.md](file:///c:/Users/onurg/source/repos/Saas.CoreX/Doc/FileStructure.md)**

---

## 🛠️ Setup and Installation

### 1. Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher
* (Optional) Running instance of **Vista.Core Backend API** (`http://localhost:8080`)

### 2. Quickstart Steps

```bash
# 1. Clone repository
git clone https://github.com/Goekss/Vista.CoreX.git
cd Vista.CoreX

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env

# 4. Start local development server
npm run dev
```

Application will run locally at `http://localhost:5173`.

### 3. Production Build

```bash
npm run build
npm run preview
```

---

## 🛡️ Security & Reliability

* **Global Error Boundary:** [ErrorBoundary.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/components/shared/ErrorBoundary.jsx) traps uncaught render errors and prevents white screens of death (*WSOD*), providing instant reload and reset controls.
* **404 Route Protection:** Dedicated and stylized [NotFound.jsx](file:///c:/Users/onurg/source/repos/Saas.CoreX/src/pages/NotFound.jsx) page handles wildcards and unauthorized navigations.
* **OWASP Token Hardening:** Access tokens are stored exclusively in-memory, mitigating XSS exfiltration risks in accordance with modern web standards.
* **Sanitized Logs:** Production builds omit sensitive user payloads, email addresses, and JWT tokens.





# =============================================================================


# =============================================================================




# Onur Gökhan Bicer — Developer Portfolio 🚀

[![Website](https://img.shields.io/badge/Live_Portfolio-GitHub_Pages-2ea44f?style=for-the-badge&logo=github)](https://goekss.github.io/Web-Portfolio/)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5 & CSS3](https://img.shields.io/badge/Stack-HTML5_%26_CSS3-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![DSGVO Compliant](https://img.shields.io/badge/DSGVO_%2F_GDPR-Compliant-0052cc?style=for-the-badge&logo=shield)](https://gdpr.eu/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

> **Sprache wählen / Dil Seçimi:**  
> 🇩🇪 [Deutsch (DE)](#-deutsch-de) &nbsp;|&nbsp; 🇹🇷 [Türkçe (TR)](#-t%C3%BCrk%C3%A7e-tr)

---

## 🇩🇪 Deutsch (DE)

### 📌 Über das Projekt

Herzlich willkommen! 👋 Schön, dass du auf meinem Portfolio vorbeischaust.

Diese Seite dient als persönlicher Hub, um meine Softwareprojekte, Weiterbildungen und Nachweise übersichtlich an einem Ort zu bündeln. Ich verfolge moderne Technologien mit großem Interesse und habe den Anspruch, jeden Tag Neues zu lernen und mich kontinuierlich weiterzuentwickeln.

Das Portfolio habe ich ganz bewusst ohne überflüssige Frameworks umgesetzt – schlank, geradlinig und mit purem **HTML5, CSS3 und JavaScript**.

---

### ✨ Hauptmerkmale & Highlights

- **⚡ Zero-Dependency & No-Build:** Keine Node-Module, kein Bundler, kein Compile-Schritt erforderlich. Direkt im Browser lauffähig und auf GitHub Pages gehostet.
- **🎛️ Dynamische Content-Map & Overlay-Architektur:** Inhalte werden dynamisch aus einer zentralen Datenstruktur (`contentMap`) geladen. Das Vollbild-Overlay (`cvCardsWrapper`) ermöglicht detailreiche Projektansichten ohne Seiten-Reloads.
- **🎨 Modernes Dark-Mode & Glassmorphism Design:** Ästhetische Benutzeroberfläche mit sanften Farbverläufen, Unschärfe-Effekten (`backdrop-filter`) und dynamischem Mauszeiger-Glow (`--mouse-x`, `--mouse-y`).
- **🎯 Phased Smooth Scrolling:** Eigene Scroll-Engine mit dreiphasiger kubischer Beschleunigung (`easeInCubic` & `easeOutCubic`) für ein natürliches Navigationsgefühl.
- **🏷️ Automatisches Tech-Stack Icon-Mapping:** Dynamische Umwandlung von Technologie-Schlagwörtern in offizielle Devicon- und CDN-Vektor-Icons mit Fallback-Textbadges.
- **🛡️ 100% DSGVO-konformes Cookie-Banner:** Google Analytics wird erst nach ausdrücklicher Einwilligung geladen. Integrierte Inline-Panels für **Datenschutzerklärung** und **Impressum**.
- **📱 Vollständig responsiv & Accessible:** Optimiert für Smartphones, Tablets und Ultra-Wide-Displays inklusive Screenreader-Labels (`aria-*`) und Skip-Links.

---

### 📂 Im Portfolio vorgestellte Projekte

| Projekt | Fokus & Architektur | Technologien | Repositories & Demos |
|---|---|---|---|
| **Vista.Core / Vista.CoreX** | Full-Stack SaaS, lokales RAG-System, CRM & Mandantenfähigkeit | C#, ASP.NET Core, EF Core, SQL Server, React, Vite, Ollama, Qdrant, Semantic Kernel, SignalR, Docker | [GitHub](https://github.com/Goekss/Vista.CoreX) · [Live Demo](https://goekss.github.io/CoreX-Demo/) |
| **GoAI ChatLab** | KI-Chatbot mit serverseitig geschütztem API-Key und Datei-Upload | React, Node.js, Express.js, Docker, GitHub Actions, OpenRouter AI | [GitHub](https://github.com/Goekss/GoAI-ChatLab) · [Live Preview](https://goekss.github.io/GoAI-ChatLab/) |
| **CRMApp-Nova** | Moderne React SPA mit Kanban-Board und JWT-Auth für ASP.NET API | React, React Router, JavaScript, REST API, JWT, Kanban State | [GitHub](https://github.com/Goekss/CrmAppNova) |
| **CRM-Anwendung** | IHK-Abschlussprojekt: Enterprise CRM mit 2FA (SMS & Mail), Exporten | C#, ASP.NET MVC, EF Core, SQL Server, Bootstrap, Twilio, MailKit | [GitHub](https://github.com/Goekss/CrmAPP) |
| **Klinik Raum Stuttgart** | Desktop-Verwaltungssoftware für Patienten, Termine und Räume | C#, .NET Framework, Windows Forms, SQL Server | [GitHub](https://github.com/Goekss/Klinikum_Stuttgart) |
| **Photo BLOG** | Mobile-First Web-Layout mit purem CSS Grid & Flexbox | HTML5, CSS3 (Reines CSS ohne Frameworks) | — |

---

### 🗂️ Verzeichnisstruktur

```text
my-portfolio/
├── index.html          # Semantisches HTML5-Grundgerüst, SEO, Meta & Navigation
├── app.js              # Anwendungslogik, State-Management, Content-Map & Events
├── style.css           # Design-System, CSS-Variablen, Layouts, Animationen & Dark Mode
├── img/                # Profilbilder, Favicon und visuelle Branding-Assets
├── projekte/           # Hochauflösende Screenshots der Softwareprojekte
└── README.md           # Projektdokumentation (DE & TR)
```

---

### 💻 Lokale Installation & Ausführung

Da dieses Projekt ohne Build-Tools auskommt, kann es sofort mit jedem statischen Webserver ausgeführt werden:

1. **Repository klonen:**
   ```bash
   git clone https://github.com/Goekss/Web-Portfolio.git
   cd Web-Portfolio
   ```

2. **Mit einem lokalen Server starten:**
   - **VS Code Live Server:** Rechtsklick auf `index.html` ➔ *Open with Live Server*
   - **Node.js (`npx serve`):**
     ```bash
     npx serve .
     ```
   - **Python:**
     ```bash
     python -m http.server 8080
     ```

3. **Im Browser öffnen:**
   Navigiere zu `http://localhost:8080` (oder dem Port deines Servers).

---

<br />

## 🇹🇷 Türkçe (TR)

### 📌 Proje Hakkında

Merhaba! 👋 Kişisel web portfolyoma hoş geldin.

Bu sayfayı; geliştirdiğim projeleri, aldığım eğitimleri ve çalışma belgelerimi derli toplu bir arada tutmak için tasarladım. Günümüz teknolojilerini yakından takip ediyor, her gün yeni bir şeyler öğrenerek kendimi bir adım öteye taşımaya odaklanıyorum.

Bu siteyi de tam bu bakış açısıyla, karmaşadan uzak standar **HTML5, CSS3 ve JavaScript** kullanarak sıfırdan hazırladım.

---

### ✨ Öne Çıkan Özellikler

- **⚡ Sıfır Bağımlılık & No-Build:** `node_modules` klasörü veya karmaşık derleme adımları yoktur. Kod doğrudan tarayıcı tarafından yorumlanır ve anında yüklenir.
- **🎛️ Dinamik İçerik Yönetimi & Modal Overlay:** Sayfadaki tüm sekmeler (`contentMap`) üzerinden dinamik olarak render edilir. Sayfa yenilenmeden tam ekran overlay mimarisiyle projeler ve belgeler incelenebilir.
- **📄 Canlı PDF ve Belge Önizleme:** Özgeçmiş (Lebenslauf), çalışma belgeleri (Arbeitszeugnisse), akademik diplomalar ve gönüllülük sertifikaları responsive `<iframe>` bileşenleri üzerinden doğrudan incelenebilir veya indirilebilir.
- **🎨 Premium Koyu Tema & Glassmorphism:** CSS modern değişkenleri, `backdrop-filter` cam efektleri ve fare hareketine duyarlı dinamik ışık halkası (`--mouse-x`, `--mouse-y`) ile zenginleştirilmiş kullanıcı deneyimi.
- **🎯 Aşamalı Pürüzsüz Kaydırma (Phased Smooth Scroll):** Standart `scroll-behavior: smooth` yerine üç aşamalı kübik hızlanma/yavaşlama (`easeInCubic` & `easeOutCubic`) formülüyle akıcı sayfa içi geçişler.
- **🏷️ Akıllı Teknoloji İkon Eşleştirmesi:** Projelerde ve yeteneklerde yazılan metinleri otomatik olarak Devicon veya özel vektörel CDN ikonlarına dönüştürür; ikonu olmayanlar için şık rozetler oluşturur.
- **🛡️ KVKK / DSGVO Uyumlu Çerez Bildirimi:** Kullanıcı açık onay vermeden Google Analytics izleme kodları çalıştırılmaz. Panel içinde anlık açılan Aydınlatma Metni (Gizlilik) ve Künye (Impressum) bölümleri mevcuttur.
- **📱 %100 Duyarlı (Responsive) & Erişilebilir:** Akıllı telefonlardan geniş ekranlı monitörlere kadar kusursuz görünüm ve erişilebilirlik (`aria-*`) standartları.

---

### 📂 Portfolyoda Sergilenen Projeler

| Proje | Mimari & Kapsam | Teknolojiler | Bağlantılar |
|---|---|---|---|
| **Vista.Core / Vista.CoreX** | Full-Stack SaaS, Kurumsal RAG Yapay Zekâ, CRM & Çoklu Kiracılık (Multi-Tenant) | C#, ASP.NET Core, EF Core, SQL Server, React, Vite, Ollama, Qdrant, Semantic Kernel, SignalR, Docker | [GitHub](https://github.com/Goekss/Vista.CoreX) · [Canlı Demo](https://goekss.github.io/CoreX-Demo/) |
| **GoAI ChatLab** | Güvenli Express proxy arkasında çalışan, dosya yükleme destekli yapay zekâ sohbet paneli | React, Node.js, Express.js, Docker, GitHub Actions, OpenRouter AI | [GitHub](https://github.com/Goekss/GoAI-ChatLab) · [Önizleme](https://goekss.github.io/GoAI-ChatLab/) |
| **CRMApp-Nova** | ASP.NET REST API ile haberleşen, Kanban panosu ve JWT doğrulamalı React SPA | React, React Router, JavaScript, REST API, JWT, Kanban State | [GitHub](https://github.com/Goekss/CrmAppNova) |
| **CRM-Anwendung** | IHK Bitirme Projesi: SMS (Twilio) & E-posta ile 2FA doğrulama, Excel/PDF raporlama | C#, ASP.NET MVC, EF Core, SQL Server, Bootstrap, Twilio, MailKit | [GitHub](https://github.com/Goekss/CrmAPP) |
| **Klinik Raum Stuttgart** | Hasta, randevu ve oda yönetimini sağlayan ilişkisel veritabanlı masaüstü yazılımı | C#, .NET Framework, Windows Forms, SQL Server | [GitHub](https://github.com/Goekss/Klinikum_Stuttgart) |
| **Photo BLOG** | Saf CSS Grid ve Flexbox mekanikleriyle geliştirilmiş Mobile-First fotoğraf arayüzü | HTML5, CSS3 (Kütüphanesiz Saf Tasarım) | — |

---

### 🗂️ Dizin Ağacı

```text
my-portfolio/
├── index.html          # Ana HTML5 iskeleti, meta etiketleri, SEO ve navigasyon
├── app.js              # Uygulama mantığı, içerik haritası (contentMap) ve olay dinleyicileri
├── style.css           # Tasarım sistemi, renk değişkenleri, responsive kurallar ve animasyonlar
├── img/                # Profil fotoğrafı, marka ve favicon görselleri
├── projekte/           # Yazılım projelerine ait yüksek çözünürlüklü ekran görüntüleri
└── README.md           # Kapsamlı proje dokümantasyonu (DE & TR)
```

---

### 💻 Yerel Ortamda Çalıştırma

Projede derleme adımı gerekmediği için herhangi bir yerel sunucu ile hemen çalıştırılabilir:

1. **Depoyu klonlayın:**
   ```bash
   git clone https://github.com/Goekss/Web-Portfolio.git
   cd Web-Portfolio
   ```

2. **Yerel sunucu başlatın:**
   - **VS Code Live Server:** `index.html` dosyasına sağ tıklayıp *Open with Live Server* seçeneğini kullanın.
   - **Node.js (`npx serve`):**
     ```bash
     npx serve .
     ```
   - **Python:**
     ```bash
     python -m http.server 8080
     ```

3. **Tarayıcınızda açın:**
   `http://localhost:8080` adresine gidin.

---

## 📬 Kontakt / İletişim

- **Geliştirici / Entwickler:** Onur Gökhan Bicer
- **Konum / Standort:** Stuttgart, Deutschland
- **E-Posta / E-Mail:** [gokhanbicer@mail.de](mailto:gokhanbicer@mail.de)
- **GitHub:** [@Goekss](https://github.com/Goekss)
- **Portfolyo:** [goekss.github.io/Web-Portfolio](https://goekss.github.io/Web-Portfolio/)

---

## 📄 Lizenz / Lisans

Bu proje [MIT Lisansı](LICENSE) kapsamında açık kaynak olarak sunulmaktadır.





# =============================================================================


# =============================================================================



# CRMapp-Nova

**Vista** ist eine moderne, komponentenbasierte **Single Page Application (SPA)**,  
die auf **React.js** basiert und eng mit dem bestehenden Projekt **[CrmAPP](https://github.com/Daddarios/CrmAPP)** verbunden ist.  
Sie kommuniziert direkt mit einem **ASP.NET Web API**-Backend und stellt Geschäftsdaten über REST-Endpunkte visuell dar.

Ziel ist es, eine wiederverwendbare, skalierbare und moderne Oberfläche für CRM-Daten zu schaffen,  
die sowohl im professionellen als auch im schulischen Umfeld eingesetzt werden kann (z. B. IHK-Projekte, Kundenpräsentationen).

---

## 🚀 Verwendete Technologien
- React.js (Create React App)
- ASP.NET Web API (REST-Schnittstellen)
- Entity Framework (Datenzugriffsschicht)
- MSSQL (Datenbank)
- TailwindCSS oder Bootstrap (Responsives UI)

---

## 🔗 Verknüpftes Projekt
- [CrmAPP (Backend)](https://github.com/Goekss/CrmAPP) – Die API, mit der Vista verbunden ist

---

## 📌 Projektstruktur
- **Frontend**: React SPA (`Vista`)
- **Backend**: ASP.NET Web API (`CrmAPP`)
- Daten werden über REST geladen und dynamisch dargestellt

---

## 🎯 Zielsetzung
Ziel des Projekts ist die Entwicklung einer modularen und wartbaren Benutzeroberfläche  
für Unternehmensdaten, mit Fokus auf API-Integration, responsives Design und moderne Entwicklungspraxis.

---

## 🌐 Beispiel-API-Endpunkte
- `GET /api/kunden` → Kundenliste
- `GET /api/kunden/personal` → Personalinformationen
- `GET /api/projekte` → Projektübersicht
- `GET /api/kunden/weather/{city}` → Wetterdaten (über OpenWeatherMap API)

---

## ⚙️ Lokale Installation

```bash
npm install
npm start





# =============================================================================


# =============================================================================

# 🏢 Enterprise CRM & Projektmanagement System (C# / ASP.NET MVC)

<p align="center">
  <a href="#deutsch-version">🇩🇪 <b>Deutsch</b></a> &nbsp;|&nbsp; 
  <a href="#turkce-surum">🇹🇷 <b>Türkçe</b></a>
</p>

[![C#](https://img.shields.io/badge/Language-C%23-239120?logo=csharp&logoColor=white)](#)
[![.NET Framework](https://img.shields.io/badge/.NET%20Framework-4.7.2-512BD4?logo=dotnet&logoColor=white)](#)
[![ASP.NET MVC](https://img.shields.io/badge/ASP.NET%20MVC-5.3-blue?logo=dotnet&logoColor=white)](#)
[![ASP.NET Web API](https://img.shields.io/badge/ASP.NET%20Web%20API-5.3.0-blueviolet?logo=dotnet&logoColor=white)](#)
[![Entity Framework](https://img.shields.io/badge/Entity%20Framework-6.5.1%20(Code--First)-success?logo=dotnet&logoColor=white)](#)
[![Microsoft SQL Server](https://img.shields.io/badge/MS%20SQL%20Server-Database-CC292B?logo=microsoftsqlserver&logoColor=white)](#)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.2.3-7952B3?logo=bootstrap&logoColor=white)](#)
[![jQuery](https://img.shields.io/badge/jQuery-3.7.0-0769AD?logo=jquery&logoColor=white)](#)
[![Two-Factor Authentication](https://img.shields.io/badge/Security-2FA%20%2B%20Lockout-critical?logo=auth0&logoColor=white)](#)
[![ClosedXML](https://img.shields.io/badge/Reporting-ClosedXML%20(Excel)-brightgreen)](#)

---

<a id="deutsch-version"></a>
# 🇩🇪 Deutsche Version

## 📌 Über das Projekt (Unternehmensinterne Management-Plattform & IHK-Abschlussprojekt)

> 📋 **Kompakt-Übersicht (Executive Summary):**  
> **Eigenverantwortliche Konzeption und Umsetzung einer internen CRM- & Projektmanagement-Plattform zur Konsolidierung verteilter Datensysteme in einer zentralen Lösung.**  
> * **4+ Kernmodule:** Kundenverwaltung, Projektsteuerung, Berichtswesen/Dokumentenablage, IT-Support (inkl. Personalverwaltung & Management-Dashboard)  
> * **Tech-Stack:** C#, .NET Framework 4.7.2, ASP.NET MVC 5, RESTful Web API, Entity Framework 6 (Code-First), MS SQL Server, JavaScript/jQuery, Bootstrap 5  
> * **Mehrwert:** Skalierbare, wartungsfreundliche und kosteneffiziente Inhouse-Alternative zu teuren Enterprise-Lizenzen bei maximalem Datenschutz (2FA & Lockout-Schutz).

Die **CrmAPP-Plattform** ist eine **unternehmensinterne, zentrale Managementlösung**, die ich eigenverantwortlich konzipiert und entwickelt habe, um sämtliche operativen Unternehmensprozesse an einem zentralen Ort zu bündeln, und zugleich mein offizielles **IHK-Abschluss- und Prüfungsprojekt (Fachinformatiker für Anwendungsentwicklung)**.

Das System kombiniert eine klassische, robuste **ASP.NET MVC Web-Architektur** mit modernen **RESTful Web APIs**, um betriebliche Kernprozesse (Kundenbeziehungen, Projektsteuerung, Personalressourcen, Dokumentenablage und Auswertungen) in einer einzigen, geschützten Unternehmensumgebung effizient, audit-sicher und benutzerfreundlich abzubilden.

---

## 🎯 Was macht dieses System & welcher Nutzen entsteht für das Unternehmen?

### ⚙️ Was macht das System?
* **Zentralisierung aller Unternehmensdaten (Single Source of Truth)**: Beseitigt isolierte Datensilos (dezentrale Excel-Tabellen, E-Mail-Notizen) und führt Kunden-, Projekt-, Personal- und Dokumentendaten in einer strukturierten SQL-Datenbank zusammen.
* **Transparente Projektsteuerung**: Ermöglicht die Zuweisung von mehreren Mitarbeitern pro Projekt, Prioritätseinstufung (`High`, `Middle`, `Low`), Terminüberwachung und Abschlusskontrolle.
* **Sichere Dokumentenablage**: Ersetzt unstrukturierte Netzlaufwerke durch eine projektspezifische Dateiverwaltung (PDF/Office bis 50MB) mit serverseitiger MIME-Prüfung.
* **Echtzeit-Kennzahlen (Management-Dashboard)**: Verschafft der Geschäftsführung und Teamleitern jederzeit einen visuellen Überblick über offene, laufende und fertiggestellte Projekte via ApexCharts.
* **Automatisierter Excel-Export**: Generiert mit einem Klick geschäftsrelevante Auswertungen über ClosedXML ohne manuelle Übertragungsfehler.

### 💼 Welchen betrieblichen & wirtschaftlichen Mehrwert hat es dem Unternehmen gebracht?
1. **⏱️ Erhebliche Zeitersparnis & Prozesseffizienz**: 
   - Das Suchen von Kundenansprechpartnern, Kontakthistorien und Projektständen wurde von durchschnittlich mehreren Minuten auf wenige Sekunden reduziert.
2. **🔒 Höchste Datensicherheit & DSGVO-Konformität**: 
   - Schutz sensibler Kundendaten durch **Zwei-Faktor-Authentifizierung (2FA via E-Mail)**, automatische Kontensperre bei Brute-Force-Angriffen und rollenbasierte Zugriffsberechtigungen (`RBAC`).
3. **📉 Minimierung von Fehlerquellen & Doppelarbeiten**: 
   - Verhindert Missverständnisse bei Kundenabsprachen durch zentral hinterlegte Ansprechpartner und transparente Team-Projektzuweisungen.
4. **💰 Kostenreduktion (Unabhängigkeit von Drittanbietern)**: 
   - Wegfall teurer monatlicher Lizenzkosten für externe CRM-SaaS-Lösungen durch eine maßgeschneiderte, intern wartbare Eigenentwicklung.
5. **🚀 Zukunftsfähigkeit & Skalierbarkeit**: 
   - Dank der integrierten **REST-Web-API** ist die Plattform jederzeit für mobile Apps oder moderne Frontend-Technologien (z. B. React.js) ohne Backend-Umbau erweiterbar.

---

## 🏗️ Software-Architektur & Entwurfsmuster

Die Anwendung folgt bewährten Software-Engineering-Prinzipien und trennt Verantwortlichkeiten strikt nach Best Practices:

* **MVC-Architektur (Model-View-Controller)**: Saubere Entkopplung von Datenmodell, Anwendungslogik und Benutzeroberfläche.
* **ViewModel-Muster (MVVM im Web)**: Strikt typisierte ViewModels (`ViewModels/`) für Validierung (`Data Annotations`), Datenschutz und Vermeidung von Overposting.
* **Code-First ORM mit Entity Framework 6**: Datenbankmodellierung direkt über C#-Entitätsklassen inklusive automatisierter Migrationen.
* **Hybride Backend-Architektur**: 
  - **MVC + Razor View Engine**: Server-seitiges Rendering für das intuitive Management-Dashboard.
  - **ASP.NET Web API 2 mit CORS**: REST-Endpunkte für moderne Frontend-Clients (z. B. React.js) und Drittsysteme.
* **Role-Based Access Control (RBAC)**: Eigener `RoleProvider` (`UserRoller`) zur rollenbasierten Zugriffskontrolle von Aktionen und Views.

---

## 🛠️ Verwendeter Tech-Stack

Projektaufbau und Abhängigkeiten wurden im Quellcode verifiziert:

### Backend & Frameworks
| Technologie | Version | Einsatzbereich |
| :--- | :--- | :--- |
| **.NET Framework** | `4.7.2` | Basis-Laufzeitumgebung |
| **C#** | `Latest` | Backend-Programmiersprache |
| **ASP.NET MVC** | `5.3.0` | Controller, Routing, Filter & Razor Views |
| **ASP.NET Web API** | `5.3.0` | RESTful API Endpoints (`api/kunden`, `api/projekte`) |
| **Entity Framework** | `6.5.1` | ORM (Code-First), LINQ-to-Entities & Migrations |
| **Microsoft SQL Server** | T-SQL | Relationale Datenbank mit relationaler Integrität |
| **MailKit & MimeKit** | `2.15.0` | Asynchroner SMTP-Mailversand für 2FA |
| **ClosedXML / EPPlus** | `0.105.0` / `8.2.1` | Dynamischer Excel-Export für Kunden, Personal & Projekte |

### Frontend & UI / UX (C# Razor & Responsive Design)
| Technologie | Beschreibung |
| :--- | :--- |
| **Razor View Engine (.cshtml)** | Server-seitig gerenderte, dynamische C#-Templates mit modularer Komponenten-Struktur |
| **Bootstrap 5.2.3** | Responsives CSS-Grid-System, flexible Layouts & moderne UI-Komponenten |
| **Custom Styling & SCSS** | Eigenständig entwickelte Stylesheets, anstelle von Utility-First Frameworks (wie Tailwind CSS) bewusst auf wartbare, semantische SCSS/CSS-Klassen und Bootstrap 5 Enterprise-Komponenten gesetzt |
| **JavaScript (ES6+) & jQuery 3.7.0** | Client-seitige Interaktivität, dynamische DOM-Manipulation und AJAX-Aufrufe |
| **jQuery Validation & Unobtrusive** | Lückenlose Validierung auf Client- und Serverebene |
| **ApexCharts & Chart.js & Highcharts** | Interaktive Dashboard-Graphen & 3D-Diagramme zur Geschäftsdaten-Visualisierung |
| **Select2** | Durchsuchbare, benutzerfreundliche Dropdown-Auswahlfelder |
| **WhatsApp Chat Widget** | Schnelle Support- und Kommunikationsanbindung |

---

## 🛡️ Sicherheitskonzept (Security Architecture)

Für den IHK-Kontext wurde ein besonderer Schwerpunkt auf praxisnahe Sicherheitsmechanismen gelegt:

1. **Zwei-Faktor-Authentifizierung (2FA via E-Mail)**:
   - Nach erfolgreicher Passwortprüfung generiert das System einen kryptografisch sicheren 6-stelligen Einmalcode.
   - Der Code wird via `MailKit` im HTML-Design versendet und besitzt ein striktes Ablaufintervall von **5 Minuten**.
2. **Brute-Force-Schutz & Account-Lockout**:
   - Nach **3 aufeinanderfolgenden Fehleingaben** wird das Benutzerkonto automatisch gesperrt (`IsLockedOut = true`, `LockoutTime`).
   - Der Benutzer erhält Rückmeldung über die verbleibenden Anmeldeversuche.
3. **Passwort-Hashing**:
   - Passwörter werden vor der Persistierung sicher gehasht (SHA-256), um Klartextspeicherung auszuschließen.
4. **FormsAuthentication & Custom RoleProvider**:
   - Rollenverwaltung (`Admin`, `Mitarbeiter`, `IT-Support`) über die Klasse `UserRoller`, abgesichert durch `[Authorize(Roles = "...")]`.
5. **CSRF & XSS Schutz**:
   - Konsequenter Einsatz von `@Html.AntiForgeryToken()` in allen POST-Formularen und HTML-Encoding durch Razor.

---

## 🚀 Kernmodule & Funktionsumfang

```
CrmAPP
├── 📊 Dashboard (Echtzeit-KPIs, Projektstatistiken, Status-Verteilungen)
├── 🏢 Kundenverwaltung (CRM, Unternehmensdaten, Logos, Ansprechpartner)
├── 👥 Personalverwaltung (Mitarbeiterkartei, Rollen, Abteilungen, Fotos)
├── 📂 Projektmanagement (Zuweisungen, Deadlines, Prioritäten: High/Mid/Low)
├── 📄 Dokumenten- & Berichtswesen (Upload von PDF/Office bis 50MB, Volltextfilter)
├── 💬 Live-Support & Kommunikation (IT-Support Übersicht, WhatsApp Widget)
└── 🔌 REST Web API (Schnittstellen für React Frontend & externe APIs)
```

### 1. Kundenverwaltung (KundenDatens)
- Vollständige Stammdatenpflege inklusive Firmenlogo-Upload.
- **1:n-Beziehung**: Beliebig viele **Ansprechpartner** (`AnsprechpartnerList`) pro Kunde mit Kontaktdaten und Filialangabe.
- **Excel-Export**: Ein-Klick-Export aller Kundendatensätze via ClosedXML.

### 2. Projektmanagement (PersonalProjekte)
- Planung und Überwachung von IT- und Unternehmensprojekten.
- Zuweisung von Kunden sowie **mehreren Projektmitarbeitern** (`n:m`-Zuordnung).
- Priorisierung (`high`, `middle`, `low`), Statusüberwachung und Abschluss-Workflow (`Fertigstellen`).
- Tabellarischer Excel-Export aller Projektdaten.

### 3. Personalverwaltung (PersonalAngaben)
- Mitarbeiter-Lifecycle, Profilbilder, Kontaktangaben und Abteilungszugehörigkeit.
- Rollenvergabe für Sicherheits- und Zugriffsebenen.

### 4. Berichtswesen & Dokumentenablage (Berichte)
- Zentraler Speicherort für projektrelevante Dokumente (`PDF`, `DOC`, `DOCX`, `XLS`, `XLSX`).
- Dateigrößenbeschränkung bis **50 MB** mit serverseitiger MIME-Type-Prüfung.
- Dynamische Filterung nach Kunde, Projekt und Freitextsuche.

### 5. Management-Dashboard
- Visualisierung des Projektfortschritts über **ApexCharts** und **Chart.js**.
- Live-Zähler für laufende vs. abgeschlossene Projekte sowie Prioritätsverteilungen.

---

## 🔌 RESTful Web API & React-Vorbereitung

Neben den klassischen Razor-Views stellt die Anwendung standardisierte Web-API-Endpunkte bereit, die für den Einsatz mit einem **React-Frontend** vorkonfiguriert sind (CORS aktiviert):

| Methode | Endpunkt | Beschreibung |
| :--- | :--- | :--- |
| `GET` | `/api/kunden` | Liefert alle Kundendaten im JSON-Format |
| `GET` | `/api/kunden/{id}` | Detailansicht eines spezifischen Kunden |
| `GET` | `/api/kunden/personal` | Mitarbeiterliste inklusive vollständiger Bild-URLs |
| `GET` | `/api/projekte` | Vollständige Projektliste mit verknüpften Kunden, Mitarbeitern & Ansprechpartnern |
| `GET` | `/api/projekte/{id}` | Detaillierte Projektinformationen nach ID |
| `GET` | `/api/kunden/weather/{city}` | Drittanbieter-Integration: Live-Wetterdaten über **OpenWeatherMap API** |

---

## ⚙️ Installation & Inbetriebnahme

### Voraussetzungen
* **Visual Studio 2019 / 2022** (mit Workload *ASP.NET und Webentwicklung*)
* **.NET Framework 4.7.2 SDK**
* **Microsoft SQL Server** (LocalDB oder Express)
* **IIS Express** (in Visual Studio integriert)

### Schritt-für-Schritt Einrichtung

1. **Repository klonen**:
   ```bash
   git clone https://github.com/IhrBenutzername/CrmAPP.git
   ```

2. **Projektmappe öffnen**:
   - `CrmAPP.sln` in Visual Studio öffnen.

3. **Verbindungszeichenfolge (Connection String) anpassen**:
   - In `Web.config` den Eintrag `Verbindung` an Ihre SQL Server Instanz anpassen:
   ```xml
   <connectionStrings>
     <add name="Verbindung" 
          connectionString="Data Source=IHRE_INSTANZ\SQLEXPRESS;Initial Catalog=CRMAPP;Integrated Security=SSPI" 
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

4. **NuGet-Pakete wiederherstellen**:
   - Rechtsklick auf die Solution -> **NuGet-Pakete wiederherstellen** (Restore NuGet Packages).

5. **Datenbank über EF-Migrationen initialisieren**:
   - In der Visual Studio Konsole (**Package Manager Console**):
   ```powershell
   Update-Database
   ```

6. **Anwendung starten**:
   - Mit `F5` oder `Strg + F5` im Browser starten (Standard: IIS Express).

---

## 💡 Fazit & Fachliche Erkenntnisse (IHK-Reflexion)

Im Rahmen dieses Abschlussprojekts wurden wesentliche Aspekte moderner Softwareentwicklung praxisnah vertieft:
- Konzeption und Modellierung relationaler Datenstrukturen mit **Entity Framework Code-First**.
- Implementierung eines mehrstufigen **Sicherheits- und Authentifizierungsmodells (2FA, Lockout, RBAC)**.
- Bereitstellung einer sauberen Schnittstelle (**RESTful API**) zur Trennung von Backend-Geschäftslogik und modernen Client-Frameworks (**React.js**).
- Entwicklung ergonomischer Benutzeroberflächen mit **C# Razor Views**, **Bootstrap 5**, individuellem **CSS/SCSS** und dynamischen Visualisierungsbibliotheken.

---
---

<a id="turkce-surum"></a>
# 🇹🇷 Türkçe Sürüm

## 📌 Proje Hakkında (Şirket İçi Merkezi Yönetim Platformu & IHK Bitirme Projesi)

> 📋 **Kısa Proje Özeti (Executive Summary):**  
> **Şirket içi dağınık veri sistemlerini tek bir merkezde toplayan kurumsal CRM ve Proje Yönetim Platformunun uçtan uca mimarisi ve geliştirilmesi.**  
> * **4+ Temel Modül:** Müşteri Yönetimi, Proje Yönetimi, Raporlama/Doküman Arşivi, Canlı Destek (ek olarak Personel Yönetimi & Yönetici Dashboard'u)  
> * **Teknoloji Yığını:** C#, .NET Framework 4.7.2, ASP.NET MVC 5, RESTful Web API, Entity Framework 6 (Code-First), MS SQL Server, JavaScript/jQuery, Bootstrap 5  
> * **Sağlanan Katma Değer:** Yüksek maliyetli kurumsal yazılımlara karşı ölçeklenebilir, bakımı kolay, sıfır lisans maliyetli ve üst düzey güvenlikli (2FA & Hesap Kilitleme) yerel şirket içi alternatif.

**CrmAPP platformu**; çalıştığım şirketin tüm operasyonel süreçlerini tek bir merkezden organize etmek amacıyla **şirket içi (intern) merkezi bir yönetim çözümü** olarak bizzat tasarlayıp geliştirdiğim, aynı zamanda Almanya **IHK (Fachinformatiker für Anwendungsentwicklung)** bitirme sınavı projemdir.

Uygulama; güçlü ve güvenilir **ASP.NET MVC** mimarisini modern **RESTful Web API** altyapısıyla birleştirerek müşteri ilişkileri, proje yönetimi, ekip koordinasyonu, kurumsal doküman arşivleme ve iş zekası analizlerini şirketin iç kullanımına özel, güvenli ve pratik tek bir platform altında toplamaktadır.

---

## 🎯 Bu Sistem Ne Yapıyor ve Şirkete Ne Kazandırdı?

### ⚙️ Bu Proje Ne Yapıyor?
* **Tüm Veriyi Tek Merkezde Toplar (Single Source of Truth)**: Şirket içinde dağınık halde bulunan Excel tabloları, e-posta notları ve masaüstü dosyalarını ortadan kaldırarak; müşteri, personel, proje ve doküman bilgilerini ilişkisel bir SQL veritabanında toplar.
* **Uçtan Uca Proje Takibi**: Projelere birden fazla çalışan (ekip) ve müşteri atamayı, önceliklendirmeyi (`High`, `Middle`, `Low`), teslim tarihlerini ve tamamlama durumlarını canlı takip eder.
* **Güvenli Dosya ve Rapor Arşivi**: Proje ve müşterilere ait teknik şartnameleri, sözleşmeleri ve raporları (50MB'a kadar PDF, Word, Excel) MIME tipi kontrolüyle güvenle saklar.
* **Gerçek Zamanlı Yönetici Özeti (Dashboard)**: Şirket yönetimine ve departman şeflerine devam eden işlerin durumunu interaktif grafiklerle (ApexCharts/Chart.js) anlık olarak sunar.
* **Otomatik Excel Raporlama**: Tek tıkla tüm müşteri ve proje verilerini ClosedXML ile kurumsal Excel formatında dışa aktarır.

### 💼 Şirkete Ne Kazandırdı? (İş Değeri & Somut Faydalar)
1. **⏱️ Ciddi Zaman Tasarrufu ve Operasyonel Hız**:
   - Personelin dağınık Excel dosyalarında müşteri veya proje detayı arama süresini dakikalardan birkaç saniyeye indirdi; günlük operasyonel verimliliği belirgin şekilde artırdı.
2. **🔒 Üst Düzey Veri Güvenliği ve KVKK/GDPR Uyumluluğu**:
   - Hassas müşteri ve personel verileri e-postalarda dolaşmak yerine; **2FA (E-posta ile İki Faktörlü Doğrulama)**, 3 hatalı girişte hesap kilitleme ve rol bazlı erişim denetimi (`RBAC`) ile koruma altına alındı.
3. **📉 Hata Oranlarının ve Mükerrer İşlerin Önlenmesi**:
   - Müşteriye kimin baktığı, projede kimlerin görevli olduğu şeffaflaştı; ekipler arası iletişim kopuklukları ve mükerrer iş yapma riski sıfırlandı.
4. **💰 Maliyet Avantajı (Sıfır Lisans Maliyeti)**:
   - Aylık kullanıcı başına yüksek döviz maliyeti çıkaran harici yabancı CRM yazılımlarına olan bağımlılığı ortadan kaldırdı; şirkete özel, sıfır lisans bedelli yerel bir sistem sağladı.
5. **🚀 Geleceğe Hazır Mimari (Ölçeklenebilirlik / Scalability)**:
   - Entegre edilen **RESTful Web API** sayesinde, backend koduna dokunmadan gelecekte sisteme React tabanlı web arayüzleri veya mobil uygulamalar bağlama esnekliği kazandırdı.

---

## 🏗️ Yazılım Mimarisi ve Tasarım Desenleri

Proje, kurumsal yazılım geliştirme standartlarına uygun, sürdürülebilir ve modüler bir mimari üzerinde inşa edilmiştir:

* **MVC (Model-View-Controller) Deseni**: İş mantığı, veritabanı modelleri ve arayüz katmanları birbirinden tamamen ayrılmıştır.
* **ViewModel (Web MVVM) Yaklaşımı**: `ViewModels/` katmanında bulunan özel sınıflar sayesinde, varlık modelleri (Entities) doğrudan arayüze maruz bırakılmaz; `Data Annotations` ile eksiksiz veri doğrulaması ve Overposting koruması sağlanır.
* **Code-First ORM (Entity Framework 6)**: Veritabanı tabloları ve ilişkileri C# sınıfları üzerinden modellenmiş, veritabanı şeması otomatik `Migrations` mekanizması ile yönetilmiştir.
* **Hibrit Backend Mimarisi**:
  - **MVC + Razor View Engine**: Yönetim platformu için sunucu taraflı derlenen, hızlı ve SEO dostu dinamik `.cshtml` sayfaları.
  - **ASP.NET Web API 2 (CORS Destekli)**: React.js gibi modern Single Page Application (SPA) frontend'ler veya mobil istemciler için JSON tabanlı RESTful servisler.
* **Rol Tabanlı Yetkilendirme (RBAC)**: Özel olarak geliştirilen `RoleProvider` (`UserRoller`) sınıfı sayesinde, kullanıcı yetkilerine göre (`Admin`, `Mitarbeiter`, `IT-Support`) sayfa ve aksiyon bazlı erişim denetimi.

---

## 🛠️ Kullanılan Teknoloji Yığını (Tech Stack)

Projenin tüm bağımlılıkları kaynak kod üzerinden doğrulanmıştır:

### Backend ve Çerçeveler
| Teknoloji | Versiyon | Görev / Kullanım Alanı |
| :--- | :--- | :--- |
| **.NET Framework** | `4.7.2` | Ana çalışma zamanı (Runtime) |
| **C#** | `Latest` | Backend programlama dili |
| **ASP.NET MVC** | `5.3.0` | Controller, Routing, Filter mekanizmaları ve Razor görünümleri |
| **ASP.NET Web API** | `5.3.0` | Harici ve frontend entegrasyonları için RESTful servisler |
| **Entity Framework** | `6.5.1` | ORM (Code-First), LINQ sorguları ve Migration yönetimi |
| **Microsoft SQL Server** | T-SQL | İlişkisel veritabanı (RDBMS) |
| **MailKit & MimeKit** | `2.15.0` | 2FA onay kodları için asenkron SMTP e-posta servisi |
| **ClosedXML / EPPlus** | `0.105.0` / `8.2.1` | Müşteri, personel ve projeler için dinamik Excel dışa aktarımı |

### Frontend & UI / UX (C# Razor ve Responsive Tasarım)
| Teknoloji | Açıklama |
| :--- | :--- |
| **Razor View Engine (.cshtml)** | Sunucu taraflı derlenen dinamik C# şablonları ve modüler bileşen yapısı |
| **Bootstrap 5.2.3** | Mobil uyumlu (Responsive) grid sistemi ve modern UI bileşenleri |
| **Custom Styling & SCSS** | Utility-first yaklaşımlar (Tailwind CSS gibi) yerine; kurumsal, bakımı kolay, semantik CSS/SCSS sınıfları ve özgün dashboard tasarımı |
| **JavaScript (ES6+) & jQuery 3.7.0** | İstemci taraflı etkileşimler, DOM manipülasyonu ve asenkron AJAX istekleri |
| **jQuery Validation & Unobtrusive** | İstemci ve sunucu tarafında çift katmanlı güvenli form doğrulama |
| **ApexCharts, Chart.js & Highcharts** | Dashboard KPI metrikleri, pasta/çubuk grafikler ve 3D görselleştirmeler |
| **Select2** | Hızlı arama ve filtreleme özelliğine sahip gelişmiş seçim kutuları |
| **WhatsApp Chat Widget** | Müşteriler ve ekip için anlık hızlı mesajlaşma desteği |

---

## 🛡️ Güvenlik Mimarisi (Security Architecture)

IHK bitirme projesinde özellikle kurumsal güvenlik standartlarına öncelik verilmiştir:

1. **İki Faktörlü Doğrulama (2FA - E-posta ile)**:
   - Başarılı kullanıcı adı ve şifre girişinin ardından sistem, arka planda kriptografik olarak güvenli 6 haneli tek kullanımlık kod üretir.
   - Kod, `MailKit` kütüphanesiyle şık bir HTML e-posta olarak gönderilir ve **5 dakikalık katı bir geçerlilik süresi** bulunur.
2. **Brute-Force Koruması ve Hesap Kilitleme (Account Lockout)**:
   - Üst üste **3 hatalı parola denemesinde** ilgili hesap otomatik olarak kilitlenir (`IsLockedOut = true`, `LockoutTime`).
   - Kullanıcıya her denemede kalan hak sayısı şeffaf olarak gösterilir.
3. **Parola Güvenliği (Hashing)**:
   - Parolalar veritabanında kesinlikle açık metin (plaintext) olarak saklanmaz; güvenli hash algoritması (SHA-256) ile şifrelenir.
4. **FormsAuthentication & Özel RoleProvider**:
   - `UserRoller` sınıfı üzerinden rol bazlı yetkilendirme uygulanır; yetkisiz erişimler `[Authorize(Roles = "...")]` nitelikleriyle engellenir.
5. **CSRF & XSS Koruması**:
   - Tüm POST formlarında `@Html.AntiForgeryToken()` doğrulaması ve Razor motorunun otomatik HTML kodlama (Encoding) mekanizması kullanılır.

---

## 🚀 Temel Modüller ve Yetenekler

```
CrmAPP
├── 📊 Yönetici Paneli (Dashboard - Gerçek zamanlı grafikler, proje durumları)
├── 🏢 Müşteri Yönetimi (CRM, firma bilgileri, logolar, çoklu yetkili kişiler)
├── 👥 Personel Yönetimi (Çalışan kartları, roller, departmanlar, fotoğraflar)
├── 📂 Proje Yönetimi (Ekip atama, teslim tarihleri, öncelik seviyeleri)
├── 📄 Doküman & Rapor Yönetimi (50MB'a kadar PDF/Word/Excel arşivi ve filtreleme)
├── 💬 Canlı Destek & İletişim (IT Destek listesi, WhatsApp entegrasyonu)
└── 🔌 REST Web API (React.js frontend ve harici servisler için hazır uç noktalar)
```

### 1. Müşteri Yönetimi (KundenDatens)
- Firma profili oluşturma, kurumsal logo yükleme ve iletişim bilgileri yönetimi.
- **1:N İlişki**: Bir müşteriye bağlı birden fazla **Yetkili Kişi (Ansprechpartner)** tanımlayabilme (şube, telefon, e-posta).
- **Excel Dışa Aktarımı**: Tüm müşteri portföyünü ClosedXML ile anında Excel tablosuna dönüştürme.

### 2. Proje Yönetimi (PersonalProjekte)
- Şirket içi ve müşteri bazlı projelerin uçtan uca planlanması ve takibi.
- Bir projeye hem müşteri hem de **birden fazla personel (ekip)** atayabilme (`n:m` ilişki).
- Öncelik derecelendirmesi (`high`, `middle`, `low`), durum takibi ve tamamlama (`Fertigstellen`) kontrolü.
- Proje listesini tek tıkla Excel formatında raporlama.

### 3. Personel Yönetimi (PersonalAngaben)
- Çalışan profilleri, biyografi, profil fotoğrafları, departman ve unvan yönetimi.
- Sistem erişim rolleri tanımlama ve yetki sınırlandırması.

### 4. Raporlama ve Doküman Arşivi (Berichte)
- Projelere ve müşterilere özel dosya arşivleme (`PDF`, `DOC`, `DOCX`, `XLS`, `XLSX`).
- **50 MB** dosya boyutu sınırı ve sunucu taraflı katı MIME-type doğrulaması.
- Müşteri, proje ve metin bazlı gelişmiş filtreleme ve indirme altyapısı.

### 5. Dashboard ve İş Analitiği
- **ApexCharts** ve **Chart.js** ile desteklenen görsel iş zekası paneli.
- Tamamlanan, devam eden ve geciken projelerin canlı sayaçları ve öncelik dağılım grafikleri.

---

## 🔌 RESTful Web API & React Entegrasyonu

MVC arayüzüne ek olarak sistem, **React.js** gibi modern frontend kütüphaneleriyle haberleşebilecek standart REST API uç noktaları sunar (CORS yapılandırması hazırdır):

| HTTP Metodu | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/api/kunden` | Tüm müşteri listesini JSON formatında döner |
| `GET` | `/api/kunden/{id}` | Belirtilen ID'ye sahip müşterinin detay bilgilerini döner |
| `GET` | `/api/kunden/personal` | Personel listesini tam görsel URL'leri ile birlikte sunar |
| `GET` | `/api/projekte` | Müşteri, personel ve yetkili detaylarıyla tam proje listesi |
| `GET` | `/api/projekte/{id}` | Seçilen projenin ilişkisel tüm ayrıntılarını döner |
| `GET` | `/api/kunden/weather/{city}` | Üçüncü taraf servis: **OpenWeatherMap API** üzerinden canlı hava durumu verisi |

---

## ⚙️ Kurulum ve Çalıştırma Rehberi

### Gereksinimler
* **Visual Studio 2019 veya 2022** (*ASP.NET ve web geliştirme* iş yükü kurulu olmalıdır)
* **.NET Framework 4.7.2 SDK**
* **Microsoft SQL Server** (LocalDB, Express veya tam sürüm)
* **IIS Express** (Visual Studio ile birlikte gelir)

### Adım Adım Kurulum

1. **Depoyu Klonlayın**:
   ```bash
   git clone https://github.com/KullaniciAdiniz/CrmAPP.git
   ```

2. **Çözümü (Solution) Açın**:
   - `CrmAPP.sln` dosyasını Visual Studio ile açın.

3. **Veritabanı Bağlantı Dizesini (Connection String) Düzenleyin**:
   - `Web.config` dosyasındaki `Verbindung` adlı bağlantı dizesini kendi SQL Server sunucunuza göre güncelleyin:
   ```xml
   <connectionStrings>
     <add name="Verbindung" 
          connectionString="Data Source=SUNUCU_ADINIZ\SQLEXPRESS;Initial Catalog=CRMAPP;Integrated Security=SSPI" 
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

4. **NuGet Paketlerini Geri Yükleyin**:
   - Çözüme sağ tıklayın -> **NuGet Paketlerini Geri Yükle** (Restore NuGet Packages).

5. **Veritabanını EF Migrations ile Oluşturun**:
   - Visual Studio içinde **Paket Yöneticisi Konsolu**'nu (Package Manager Console) açın ve çalıştırın:
   ```powershell
   Update-Database
   ```

6. **Projeyi Başlatın**:
   - `F5` veya `Ctrl + F5` tuşlarına basarak projeyi tarayıcınızda başlatın.

---

## 💡 Sonuç ve Mesleki Kazanımlar (IHK Değerlendirmesi)

Bu bitirme projesi sürecinde kurumsal bir yazılımın yaşam döngüsüne dair önemli kazanımlar elde edilmiştir:
- **Entity Framework Code-First** ile ilişkisel veritabanı modellemesi ve migration yönetimi.
- Çok katmanlı **güvenlik ve kimlik doğrulama mimarisi (2FA, Brute-Force Kilitleme, RBAC)** kurgulanması.
- Backend iş mantığını modern istemcilere (**React.js**) açan standart bir **RESTful Web API** tasarımı.
- **C# Razor Views**, **Bootstrap 5**, özel **CSS/SCSS** ve dinamik grafik kütüphaneleriyle kullanıcı dostu, ergonomik arayüz geliştirme deneyimi.





# =============================================================================


# =============================================================================




# 🏥 Klinikum Stuttgart – Hospital Management System

<p align="center">
  <img src="https://img.shields.io/badge/.NET%20Framework-4.7.2-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" alt=".NET Framework 4.7.2" />
  <img src="https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=csharp&logoColor=white" alt="C#" />
  <img src="https://img.shields.io/badge/Windows%20Forms-0078D7?style=for-the-badge&logo=windows&logoColor=white" alt="Windows Forms" />
  <img src="https://img.shields.io/badge/MS%20SQL%20Server-CC292B?style=for-the-badge&logo=microsoftsqlserver&logoColor=white" alt="SQL Server" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <b>🌐 Sprachen / Diller / Languages:</b><br>
  <a href="#-deutsch">🇩🇪 Deutsch</a> &nbsp;|&nbsp;
  <a href="#-t%C3%BCrk%C3%A7e">🇹🇷 Türkçe</a> &nbsp;|&nbsp;
  <a href="#-english">🇬🇧 English</a>
</p>

> **Hinweis / Not / Note:** Dies ist ein **Portfolio- und Lernprojekt** (Mock/Demo), kein produktionsreifes Medizinprodukt.
> Bu bir **portfolyo / öğrenme projesidir** (mock/demo), üretim ortamı için hazır bir tıbbi ürün değildir.
> This is a **portfolio / learning project** (mock/demo), not a production-ready medical product.

---

## 🇩🇪 Deutsch

### 👋 Herzlich Willkommen!

**Klinikum Stuttgart** ist eine Desktop-Anwendung zur Verwaltung von Krankenhausabläufen: Patientenregistrierung, Terminvergabe, Arztverwaltung, Fachabteilungen und klinikweite Mitteilungen. Die Oberfläche ist vollständig auf **Deutsch**.

Das Projekt ist als **vorzeigbares Demo-System** gedacht: Es lässt sich nach dem Klonen ohne Datenbankkonfiguration starten, enthält Beispieldaten und ist so strukturiert, dass es zu einem echten Produkt weiterentwickelt werden kann.

---

### ✨ Funktionsumfang

| Modul | Funktionen |
|---|---|
| 🚪 Haupteingang | Zentrale Startseite mit Weiterleitung zu Patient, Arzt und Sekretariat |
| 🩺 Patient | Registrierung, Login, freie Termine suchen (Fachrichtung → Arzt), Termin buchen, Beschwerden hinterlegen, Terminhistorie, Profil bearbeiten |
| 👨‍⚕️ Arzt | Login, eigene Terminliste, Patienten-Beschwerden einsehen, Klinik-Mitteilungen lesen, Profil bearbeiten |
| 📋 Sekretariat | Ärzte- und Fachrichtungslisten, Terminslots anlegen, Ärzte-CRUD, Fächer-CRUD, Mitteilungen versenden, Gesamtliste aller Termine |

> Der Arztbereich listet **alle** Termine des angemeldeten Arztes – nicht nur die des aktuellen Tages.

---

### 🧰 Tech-Stack

| Bereich | Verwendet |
|---|---|
| Sprache | C# (C# 5-kompatibel, klassisches Projektformat) |
| UI | Windows Forms (`WinExe`) |
| Zielplattform | .NET Framework **4.7.2** |
| Datenbank | Microsoft SQL Server (Express, LocalDB oder höher) |
| Datenzugriff | ADO.NET (`System.Data.SqlClient`), SQL-Skripte direkt in den Formularen |
| Externe Pakete | **keine** (nur .NET-Framework-Bordmittel, kein NuGet) |
| IDE / Build | Visual Studio 2022 (Solution Format 12.00, VS 17.7) oder MSBuild |
| Lizenz | MIT |

---

### 📦 Voraussetzungen

* Windows 10/11
* **.NET Framework 4.7.2** (Runtime ist in Windows enthalten; für den Build wird das Developer Pack bzw. Visual Studio benötigt)
* Zum **Ausführen**: keine weiteren Tools
* Zum **Selbstbauen**: Visual Studio 2022 mit Workload „.NET-Desktopentwicklung“ *oder* MSBuild
* Zum **Verbinden mit einer echten Datenbank**: SQL Server (Express genügt) + SQL Server Management Studio (SSMS)
* Zum **Demo-Modus ohne Setup**: SQL Server Express **LocalDB** oder eine laufende Express-Instanz `.\SQLEXPRESS`

---

### 🚀 Schnellstart

#### Variante A – Demo-Modus (kein Setup nötig)

```powershell
Start-Process .\Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe
```

Die Anwendung sucht beim Start automatisch nach einer lokalen SQL-Server-Instanz
(`(LocalDB)\MSSQLLocalDB`, `.\SQLEXPRESS`, `localhost`), legt bei Bedarf die Datenbank
`Klinikum_Stuttgart_Demo` an, spielt Schema und Beispieldaten ein und öffnet das Hauptfenster.
Im Fenstertitel erscheint dann **„Klinikum Stuttgart – Demo-Modus“**.
Die Login-Formulare sind mit Demo-Zugangsdaten vorbelegt – ein Klick auf „Einloggen“ genügt.

Findet die Anwendung keinen SQL Server, erscheint eine Meldung mit Einrichtungsanleitung statt eines Absturzes.

#### Variante B – Eigene Datenbank verwenden

1. **Datenbank bereitstellen** – eine der beiden Möglichkeiten:
   * [`Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac`](./Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac) in SSMS über *„Data-tier Application importieren“* importieren, **oder**
   * [`Klinikum_Stuttgart_Demo.sql`](./Klinikum_Stuttgart/Database/Klinikum_Stuttgart_Demo.sql) in SSMS in einer neuen Datenbank ausführen (Schema + Beispieldaten, idempotent).
2. **Connection-String setzen** – genau **eine** Stelle, in [`App.config`](./Klinikum_Stuttgart/App.config):

   ```xml
   <connectionStrings>
     <add name="KlinikumConnectionString"
          connectionString="Data Source=.\SQLEXPRESS;Initial Catalog=Klinikum_Stuttgart;Integrated Security=True"
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

   Bleibt der Wert leer, greift automatisch der Demo-Modus.
3. Anwendung starten (siehe Variante A) oder in Visual Studio mit **F5**.

> ⚠️ Der Connection-String steht **nicht mehr** im Quellcode. Die früher fest eingetragene
> Verbindung in `FormMitteilungen.cs` wurde entfernt – alle Formulare nutzen jetzt
> [`SQLverbindung.cs`](./Klinikum_Stuttgart/SQLverbindung.cs).

#### Variante C – Selbst kompilieren

```powershell
# In Visual Studio 2022: Klinikum_Stuttgart.sln öffnen und F5 drücken
# oder über MSBuild:
msbuild .\Klinikum_Stuttgart.sln /t:Build /p:Configuration=Debug
```

Ergebnis: `Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe`

> `dotnet build` funktioniert **nicht**, weil das Projekt das klassische (Nicht-SDK-)Format verwendet. Bitte MSBuild oder Visual Studio nutzen.

---

### 🔑 Demo-Zugänge

Im **Demo-Modus sind die Zugangsdaten bereits eingetragen** – einfach auf „Einloggen“ klicken.
Die Anwendung übernimmt automatisch den ersten Datensatz je Rolle, die Vorbelegung bleibt also auch nach eigenen Änderungen an den Stammdaten korrekt.

| Rolle | Bürger-ID | Passwort | Name |
|---|---|---|---|
| 👨‍⚕️ Arzt | `48160725390` | `4172` | Katrin Waldmann (Kardiologie) |
| 👨‍⚕️ Arzt | `17940263854` | `6418` | Markus Zeidler (Hals-Nasen-Ohren) |
| 👨‍⚕️ Arzt | `75832194066` | `1829` | Ulrike Sonnemann (Onkologie) |
| 📋 Sekretariat | `57301846299` | `4416` | Nadine Krämer |
| 📋 Sekretariat | `82640517399` | `2873` | Oliver Sandberg |
| 🩺 Patient | `34719285601` | `2468` | Leonie Hartmann |
| 🩺 Patient | `86204715933` | `8372` | Bernd Kuhlmann |
| 🩺 Patient | `51938472660` | `6153` | Sandra Petrov |

**Weitere Testdaten:** 12 Ärzte, 13 Fachrichtungen, 8 Patienten, 16 Termine (10 frei / 6 vergeben inkl. Beschwerden) und 5 Mitteilungen.
Beim Import der `.bacpac` gelten die Zugänge der Originaldatei; die Vorbelegung nutzt dann den ersten Datensatz der jeweiligen Tabelle.

---

### 🗄️ Datenbankschema

6 Tabellen, jeder Primärschlüssel ist ein `IDENTITY`-Feld. Es gibt **keine** Fremdschlüssel – Beziehungen werden über Textwerte hergestellt (z. B. `Tbl_Termine.TerminArzt` = „Vorname Nachname“).

| Tabelle | Spalten |
|---|---|
| `Tbl_Patient` | `Ptid` (smallint, identity), `PtName`, `PtNachname`, `PtBürgerID` (nchar(11)), `PtTelnummer`, `PtPasswort`, `PtGeschlecht` |
| `Tbl_Doktor` | `Drid` (tinyint, identity), `DrName`, `DrNachname`, `DrFachrichtung`, `DrBürgerID` (char(11)), `DrPasswort` |
| `Tbl_Sekretärin` | `Sekrid` (tinyint, identity), `SekrNameNachname`, `SekrBürgerID` (char(11)), `SekrPasswort` |
| `Tbl_Fach` | `Fachid` (tinyint, identity), `FachName` |
| `Tbl_Termine` | `Terminid` (int, identity), `TerminDatum` (Text, `TT.MM.JJJJ`), `TerminUhr` (Text, `HH:MM`), `TerminFach`, `TerminArzt`, `TerminStatus` (bit, Default `0` = frei), `Ptid`, `PatientBeschwerden` (varchar(80)) |
| `Tbl_Mitteilungen` | `MitteilungsId` (smallint, identity), `Mitteilung` (varchar(max)) |

---

### 🗂️ Projektstruktur

```text
Klinikum_Stuttgart/
├─ Klinikum_Stuttgart.sln                  Visual-Studio-Solution
├─ README.md
├─ LICENSE                                  MIT
├─ Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac   Datenbank-Export (Schema + Daten)
└─ Klinikum_Stuttgart/
   ├─ Program.cs                            Einstiegspunkt + globale Fehlerbehandlung
   ├─ SQLverbindung.cs                      zentrale Verbindung / Demo-Modus
   ├─ UiHelper.cs                           Fenster zentrieren + an den Bildschirm anpassen
   ├─ App.config                            Connection-String (KlinikumConnectionString)
   ├─ Database/
   │  └─ Klinikum_Stuttgart_Demo.sql        Schema + Beispieldaten (in die .exe eingebettet)
   ├─ Form*.cs / Form*.Designer.cs / *.resx 15 Formulare inkl. Layout und Bildern
   └─ Properties/                           AssemblyInfo, Ressourcen, Settings
```

| Formular | Modul | Aufgabe |
|---|---|---|
| `FormEINGANG` | Start | Weiterleitung zu den drei Portalen |
| `FormPatientLogin` | Patient | Anmeldung, Link zur Registrierung |
| `FormPatientRegistrierung` | Patient | Neuanlage eines Patienten |
| `FormPatientDetail` | Patient | Terminsuche/-buchung, Historie, Beschwerden |
| `FormPatientEinstellung` | Patient | Profil ändern |
| `FormDoktorLogin` | Arzt | Anmeldung |
| `FormDoktorDetail` | Arzt | Terminliste + Beschwerden des Patienten |
| `FormDoktorEinstellung` | Arzt | Menüfenster zum Profil |
| `FormDoktorBearbeitung` | Arzt | Profil (Fachrichtung, Passwort) ändern |
| `FormMitteilungen` | Arzt | Klinik-Mitteilungen anzeigen |
| `FormSekretariatLogin` | Sekretariat | Anmeldung |
| `FormSekretariatDetail` | Sekretariat | Übersicht, Terminslot anlegen, Mitteilung senden |
| `FormSekretariatDrPanel` | Sekretariat | Ärzte-CRUD |
| `FormSekretariatDrFächer` | Sekretariat | Fächer-CRUD |
| `FormSekTerList` | Sekretariat | Liste aller Termine |

---

### ⚠️ Bekannte Einschränkungen (bewusst offen)

Dieses Projekt ist ein Lern-/Demo-Stand. Für einen echten Einsatz fehlen unter anderem:

* **Passwörter im Klartext** (`PtPasswort`, `DrPasswort`, `SekrPasswort`) – kein Hashing, keine Salts
* **Zwei Abfragen mit String-Verkettung** (SQL-Injection-Risiko): `FormPatientDetail.cs` (Zimmer-/Terminabfrage) und `FormDoktorDetail.cs`
* **Keine Fremdschlüssel, Indizes oder Unique-Constraints** → keine referenzielle Integrität
* **Legacy-Datenzugriff**: `SQLverbindung.verbindung()` öffnet pro Aufruf eine neue Verbindung; einige Aufrufstellen schließen eine andere Instanz als die geöffnete (Aufräumen übernimmt der GC). Im Demo-Modus ist deshalb `Pooling=False` gesetzt.
* **Keine automatisierten Tests**, kein Logging, keine Async-Verarbeitung
* **Nur Deutsch** in der Oberfläche (keine Lokalisierung)
* Termin-Datum/-Uhrzeit als Text, Arztzuordnung über den Namen statt über IDs
* Große Bilder sind in den `.resx`-Dateien eingebettet und blähen das Repository auf

**Nächste sinnvolle Schritte:** Passwort-Hashing, restliche Abfragen parametrisieren, PK/FK + Indizes ergänzen, Repository-Schicht und Tests einführen, Internationalisierung.

---

<br>

## 🇹🇷 Türkçe

### 👋 Merhaba!

**Klinikum Stuttgart**, hastane iş akışlarını yöneten bir masaüstü uygulamasıdır: hasta kaydı, randevu verme, doktor yönetimi, branş yönetimi ve hastane duyuruları. Arayüz tamamen **Almanca**dır.

Proje bir **portfolyo / demo sistemi** olarak tasarlandı: Klonladıktan sonra veritabanı ayarı yapmadan çalışır, örnek verilerle gelir ve gerçek bir ürüne dönüştürülebilecek şekilde yapılandırılmıştır.

---

### ✨ Özellikler

| Modül | İşlevler |
|---|---|
| 🚪 Ana giriş | Hasta, doktor ve sekreterya portallarına yönlendirme |
| 🩺 Hasta | Kayıt, giriş, boş randevu arama (branş → doktor), randevu alma, şikayet yazma, randevu geçmişi, profil düzenleme |
| 👨‍⚕️ Doktor | Giriş, kendi randevu listesi, hasta şikayetlerini görüntüleme, duyuruları okuma, profil düzenleme |
| 📋 Sekreterya | Doktor ve branş listeleri, randevu slotu oluşturma, doktor CRUD, branş CRUD, duyuru gönderme, tüm randevuların listesi |

> Doktor paneli **sadece bugünün** değil, o doktorun **tüm** randevularını listeler.

---

### 🧰 Teknoloji Yığını

| Alan | Kullanılan |
|---|---|
| Dil | C# (C# 5 uyumlu, klasik proje formatı) |
| Arayüz | Windows Forms (`WinExe`) |
| Hedef platform | .NET Framework **4.7.2** |
| Veritabanı | Microsoft SQL Server (Express, LocalDB veya üstü) |
| Veri erişimi | ADO.NET (`System.Data.SqlClient`), SQL sorguları formların içinde |
| Harici paket | **yok** (sadece .NET Framework kitaplıkları, NuGet kullanılmıyor) |
| IDE / derleme | Visual Studio 2022 (Solution 12.00, VS 17.7) veya MSBuild |
| Lisans | MIT |

---

### 📦 Ön koşullar

* Windows 10/11
* **.NET Framework 4.7.2** (çalıştırmak için Windows'ta hazır gelir; derlemek için Developer Pack veya Visual Studio gerekir)
* **Çalıştırmak için** başka araç gerekmez
* **Derlemek için**: Visual Studio 2022 (".NET masaüstü geliştirme" iş yükü) *veya* MSBuild
* **Gerçek veritabanına bağlanmak için**: SQL Server (Express yeterli) + SQL Server Management Studio (SSMS)
* **Kurulumsuz demo modu için**: SQL Server Express **LocalDB** ya da çalışan bir `.\SQLEXPRESS` örneği

---

### 🚀 Hızlı Başlangıç

#### Seçenek A – Demo modu (kurulum gerekmez)

```powershell
Start-Process .\Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe
```

Uygulama açılışta yerel bir SQL Server örneği arar (`(LocalDB)\MSSQLLocalDB`, `.\SQLEXPRESS`, `localhost`),
gerekirse `Klinikum_Stuttgart_Demo` veritabanını oluşturur, şemayı ve örnek verileri yükler ve ana pencereyi açar.
Pencere başlığında **„Klinikum Stuttgart – Demo-Modus“** yazar.
Giriş formları demo hesaplarıyla önceden doldurulur – „Einloggen“ düğmesine basmak yeterlidir.

SQL Server bulunamazsa çökme yerine, kurulum adımlarını anlatan bir mesaj gösterilir.

#### Seçenek B – Kendi veritabanını kullanma

1. **Veritabanını hazırlayın** – iki yoldan biri:
   * [`Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac`](./Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac) dosyasını SSMS'te *"Data-tier Application Import"* ile içe aktarın, **veya**
   * [`Klinikum_Stuttgart_Demo.sql`](./Klinikum_Stuttgart/Database/Klinikum_Stuttgart_Demo.sql) script'ini SSMS'te yeni bir veritabanında çalıştırın (şema + örnek veriler, idempotent).
2. **Connection string'i ayarlayın** – tek bir yerde, [`App.config`](./Klinikum_Stuttgart/App.config):

   ```xml
   <connectionStrings>
     <add name="KlinikumConnectionString"
          connectionString="Data Source=.\SQLEXPRESS;Initial Catalog=Klinikum_Stuttgart;Integrated Security=True"
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

   Boş bırakılırsa otomatik demo modu kullanılır.
3. Uygulamayı başlatın (Seçenek A) veya Visual Studio'da **F5**.

> ⚠️ Connection string artık **kodun içinde değil**. Daha önce `FormMitteilungen.cs` içine sabitlenen
> bağlantı kaldırıldı; tüm formlar [`SQLverbindung.cs`](./Klinikum_Stuttgart/SQLverbindung.cs) üzerinden bağlanır.

#### Seçenek C – Kendiniz derleyin

```powershell
# Visual Studio 2022: Klinikum_Stuttgart.sln dosyasını açın ve F5
# veya MSBuild ile:
msbuild .\Klinikum_Stuttgart.sln /t:Build /p:Configuration=Debug
```

Çıktı: `Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe`

> Proje klasik (SDK olmayan) formatta olduğu için `dotnet build` **çalışmaz**. MSBuild veya Visual Studio kullanın.

---

### 🔑 Demo hesapları

**Demo modunda alanlar önceden doldurulur** – tek yapılacak „Einloggen“ düğmesine basmak.
Uygulama her rol için ilk kaydı otomatik getirir; kendi eklediğiniz kayıtlardan sonra da doğru çalışır.

| Rol | Bürger-ID | Şifre | Ad |
|---|---|---|---|
| 👨‍⚕️ Doktor | `48160725390` | `4172` | Katrin Waldmann (Kardiyoloji) |
| 👨‍⚕️ Doktor | `17940263854` | `6418` | Markus Zeidler (KBB) |
| 👨‍⚕️ Doktor | `75832194066` | `1829` | Ulrike Sonnemann (Onkoloji) |
| 📋 Sekreterya | `57301846299` | `4416` | Nadine Krämer |
| 📋 Sekreterya | `82640517399` | `2873` | Oliver Sandberg |
| 🩺 Hasta | `34719285601` | `2468` | Leonie Hartmann |
| 🩺 Hasta | `86204715933` | `8372` | Bernd Kuhlmann |
| 🩺 Hasta | `51938472660` | `6153` | Sandra Petrov |

**Ek test verisi:** 12 doktor, 13 branş, 8 hasta, 16 randevu (10 boş / 6 dolu + şikayetler) ve 5 duyuru.
`.bacpac` içe aktarıldığında orijinal dosyadaki hesaplar geçerlidir; ön doldurma her tablonun ilk kaydını kullanır.

---

### 🗄️ Veritabanı şeması

6 tablo; tüm birincil anahtarlar `IDENTITY`. **Yabancı anahtar yoktur** – ilişkiler metin değerlerle kurulur (örn. `Tbl_Termine.TerminArzt` = „Ad Soyad“).

| Tablo | Kolonlar |
|---|---|
| `Tbl_Patient` | `Ptid` (smallint, identity), `PtName`, `PtNachname`, `PtBürgerID` (nchar(11)), `PtTelnummer`, `PtPasswort`, `PtGeschlecht` |
| `Tbl_Doktor` | `Drid` (tinyint, identity), `DrName`, `DrNachname`, `DrFachrichtung`, `DrBürgerID` (char(11)), `DrPasswort` |
| `Tbl_Sekretärin` | `Sekrid` (tinyint, identity), `SekrNameNachname`, `SekrBürgerID` (char(11)), `SekrPasswort` |
| `Tbl_Fach` | `Fachid` (tinyint, identity), `FachName` |
| `Tbl_Termine` | `Terminid` (int, identity), `TerminDatum` (metin, `GG.AA.YYYY`), `TerminUhr` (metin, `SS:DD`), `TerminFach`, `TerminArzt`, `TerminStatus` (bit, varsayılan `0` = boş), `Ptid`, `PatientBeschwerden` (varchar(80)) |
| `Tbl_Mitteilungen` | `MitteilungsId` (smallint, identity), `Mitteilung` (varchar(max)) |

---

### 🗂️ Proje yapısı

```text
Klinikum_Stuttgart/
├─ Klinikum_Stuttgart.sln                  Visual Studio çözümü
├─ README.md
├─ LICENSE                                  MIT
├─ Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac   Veritabanı yedeği (şema + veri)
└─ Klinikum_Stuttgart/
   ├─ Program.cs                            Giriş noktası + global hata yönetimi
   ├─ SQLverbindung.cs                      merkezî bağlantı yönetimi / demo modu
   ├─ UiHelper.cs                           pencereleri ortalama + ekrana sığdırma
   ├─ App.config                            Connection string (KlinikumConnectionString)
   ├─ Database/
   │  └─ Klinikum_Stuttgart_Demo.sql        Şema + örnek veriler (exe içine gömülü)
   ├─ Form*.cs / Form*.Designer.cs / *.resx 15 form (tasarım ve görseller dahil)
   └─ Properties/                           AssemblyInfo, kaynaklar, ayarlar
```

| Form | Modül | Görev |
|---|---|---|
| `FormEINGANG` | Başlangıç | Üç portala yönlendirme |
| `FormPatientLogin` | Hasta | Giriş, kayıt bağlantısı |
| `FormPatientRegistrierung` | Hasta | Yeni hasta kaydı |
| `FormPatientDetail` | Hasta | Randevu arama/ alma, geçmiş, şikayet |
| `FormPatientEinstellung` | Hasta | Profil güncelleme |
| `FormDoktorLogin` | Doktor | Giriş |
| `FormDoktorDetail` | Doktor | Randevu listesi + hasta şikayeti |
| `FormDoktorEinstellung` | Doktor | Profile giden menü penceresi |
| `FormDoktorBearbeitung` | Doktor | Profil (branş, şifre) güncelleme |
| `FormMitteilungen` | Doktor | Hastane duyurularını görüntüleme |
| `FormSekretariatLogin` | Sekreterya | Giriş |
| `FormSekretariatDetail` | Sekreterya | Genel bakış, randevu slotu oluşturma, duyuru gönderme |
| `FormSekretariatDrPanel` | Sekreterya | Doktor CRUD |
| `FormSekretariatDrFächer` | Sekreterya | Branş CRUD |
| `FormSekTerList` | Sekreterya | Tüm randevuların listesi |

---

### ⚠️ Bilinen sınırlamalar (bilerek açık bırakıldı)

Bu proje bir öğrenme/demo sürümüdür. Gerçek kullanım için eksikler:

* **Şifreler düz metin** (`PtPasswort`, `DrPasswort`, `SekrPasswort`) – hash/salt yok
* **İki sorguda string birleştirme** (SQL injection riski): `FormPatientDetail.cs` ve `FormDoktorDetail.cs`
* **Yabancı anahtar, index ve unique kısıt yok** → referans bütünlüğü yok
* **Eski veri erişim deseni**: `SQLverbindung.verbindung()` her çağrıda yeni bağlantı açar; bazı yerlerde açılan bağlantı yerine başka bir örnek kapatılır (temizliği GC yapar). Bu nedenle demo modunda `Pooling=False` kullanılır.
* **Otomatik test yok**, loglama yok, async işlem yok
* Arayüz **sadece Almanca** (yerelleştirme yok)
* Randevu tarihi/saati metin olarak tutulur, doktor eşleşmesi isim üzerinden yapılır
* Görseller `.resx` dosyalarına gömülü olduğu için depo boyutu büyük

**Sonraki mantıklı adımlar:** şifre hash'leme, kalan sorguları parametreleştirme, PK/FK + index ekleme, repository katmanı ve testler, çoklu dil desteği.

---

<br>

## 🇬🇧 English

### 👋 Welcome!

**Klinikum Stuttgart** is a desktop application for hospital administration: patient registration, appointment booking, doctor management, departments and hospital-wide announcements. The user interface is entirely in **German**.

The project is meant as a **presentable demo system**: it runs right after cloning without any database configuration, ships with sample data, and is structured so it can be developed into a real product.

---

### ✨ Features

| Module | Capabilities |
|---|---|
| 🚪 Gateway | Central start screen routing to patient, doctor and secretariat areas |
| 🩺 Patient | Registration, login, search free slots (specialty → doctor), book an appointment, submit complaints, appointment history, profile editing |
| 👨‍⚕️ Doctor | Login, personal appointment list, review patient complaints, read announcements, edit profile |
| 📋 Secretariat | Doctor and department lists, create appointment slots, doctor CRUD, department CRUD, send announcements, master appointment list |

> The doctor workspace lists **all** appointments of the signed-in doctor, not just today's.

---

### 🧰 Tech Stack

| Area | Used |
|---|---|
| Language | C# (C# 5 compatible, classic project format) |
| UI | Windows Forms (`WinExe`) |
| Target | .NET Framework **4.7.2** |
| Database | Microsoft SQL Server (Express, LocalDB or higher) |
| Data access | ADO.NET (`System.Data.SqlClient`), SQL embedded in the forms |
| External packages | **none** (framework libraries only, no NuGet) |
| IDE / build | Visual Studio 2022 (solution format 12.00, VS 17.7) or MSBuild |
| License | MIT |

---

### 📦 Prerequisites

* Windows 10/11
* **.NET Framework 4.7.2** (runtime ships with Windows; building requires the developer pack or Visual Studio)
* To **run**: nothing else
* To **build**: Visual Studio 2022 with the “.NET desktop development” workload *or* MSBuild
* To **use a real database**: SQL Server (Express is enough) + SQL Server Management Studio (SSMS)
* For the **zero-config demo mode**: SQL Server Express **LocalDB** or a running `.\SQLEXPRESS` instance

---

### 🚀 Quick Start

#### Option A – Demo mode (no setup)

```powershell
Start-Process .\Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe
```

On startup the application looks for a local SQL Server instance
(`(LocalDB)\MSSQLLocalDB`, `.\SQLEXPRESS`, `localhost`), creates the database
`Klinikum_Stuttgart_Demo` if needed, applies schema and sample data, and opens the main window.
The window title then shows **“Klinikum Stuttgart – Demo-Modus”**.
The login forms come prefilled with demo credentials – one click on “Einloggen” is all it takes.

If no SQL Server can be found, a dialog with setup instructions appears instead of a crash.

#### Option B – Use your own database

1. **Provide the database** – either:
   * import [`Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac`](./Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac) via SSMS *“Import Data-tier Application”*, **or**
   * run [`Klinikum_Stuttgart_Demo.sql`](./Klinikum_Stuttgart/Database/Klinikum_Stuttgart_Demo.sql) in SSMS against a new database (schema + sample data, idempotent).
2. **Set the connection string** – in exactly one place, [`App.config`](./Klinikum_Stuttgart/App.config):

   ```xml
   <connectionStrings>
     <add name="KlinikumConnectionString"
          connectionString="Data Source=.\SQLEXPRESS;Initial Catalog=Klinikum_Stuttgart;Integrated Security=True"
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

   Leave it empty to use the automatic demo mode.
3. Start the application (Option A) or press **F5** in Visual Studio.

> ⚠️ The connection string is **no longer hard-coded**. The machine-specific string that used to live in
> `FormMitteilungen.cs` was removed – every form now goes through
> [`SQLverbindung.cs`](./Klinikum_Stuttgart/SQLverbindung.cs).

#### Option C – Build from source

```powershell
# Visual Studio 2022: open Klinikum_Stuttgart.sln and press F5
# or with MSBuild:
msbuild .\Klinikum_Stuttgart.sln /t:Build /p:Configuration=Debug
```

Output: `Klinikum_Stuttgart\bin\Debug\Klinikum_Stuttgart.exe`

> `dotnet build` does **not** work because the project uses the classic (non-SDK) format. Use MSBuild or Visual Studio.

---

### 🔑 Demo Accounts

In **demo mode the credentials are already filled in** – just click “Einloggen”.
The application picks the first record per role automatically, so the prefill stays correct even after you edit the master data.

| Role | Citizen ID | Password | Name |
|---|---|---|---|
| 👨‍⚕️ Doctor | `48160725390` | `4172` | Katrin Waldmann (Cardiology) |
| 👨‍⚕️ Doctor | `17940263854` | `6418` | Markus Zeidler (ENT) |
| 👨‍⚕️ Doctor | `75832194066` | `1829` | Ulrike Sonnemann (Oncology) |
| 📋 Secretariat | `57301846299` | `4416` | Nadine Krämer |
| 📋 Secretariat | `82640517399` | `2873` | Oliver Sandberg |
| 🩺 Patient | `34719285601` | `2468` | Leonie Hartmann |
| 🩺 Patient | `86204715933` | `8372` | Bernd Kuhlmann |
| 🩺 Patient | `51938472660` | `6153` | Sandra Petrov |

**More test data:** 12 doctors, 13 specialties, 8 patients, 16 appointments (10 free / 6 booked incl. complaints) and 5 announcements.
When importing the `.bacpac`, the credentials of the original file apply; the prefill simply uses the first record of each table.

---

### 🗄️ Database Schema

Six tables; every primary key is an `IDENTITY` column. There are **no foreign keys** – relations are expressed through text values (e.g. `Tbl_Termine.TerminArzt` = “First Last”).

| Table | Columns |
|---|---|
| `Tbl_Patient` | `Ptid` (smallint, identity), `PtName`, `PtNachname`, `PtBürgerID` (nchar(11)), `PtTelnummer`, `PtPasswort`, `PtGeschlecht` |
| `Tbl_Doktor` | `Drid` (tinyint, identity), `DrName`, `DrNachname`, `DrFachrichtung`, `DrBürgerID` (char(11)), `DrPasswort` |
| `Tbl_Sekretärin` | `Sekrid` (tinyint, identity), `SekrNameNachname`, `SekrBürgerID` (char(11)), `SekrPasswort` |
| `Tbl_Fach` | `Fachid` (tinyint, identity), `FachName` |
| `Tbl_Termine` | `Terminid` (int, identity), `TerminDatum` (text, `DD.MM.YYYY`), `TerminUhr` (text, `HH:MM`), `TerminFach`, `TerminArzt`, `TerminStatus` (bit, default `0` = free), `Ptid`, `PatientBeschwerden` (varchar(80)) |
| `Tbl_Mitteilungen` | `MitteilungsId` (smallint, identity), `Mitteilung` (varchar(max)) |

---

### 🗂️ Project Structure

```text
Klinikum_Stuttgart/
├─ Klinikum_Stuttgart.sln                  Visual Studio solution
├─ README.md
├─ LICENSE                                  MIT
├─ Klinikum_Stuttgart_MicrosoftSqlServer_All_DATA.bacpac   database export (schema + data)
└─ Klinikum_Stuttgart/
   ├─ Program.cs                            entry point + global error handling
   ├─ SQLverbindung.cs                      central connection handling / demo mode
   ├─ UiHelper.cs                           window centering + screen-size clamping
   ├─ App.config                            connection string (KlinikumConnectionString)
   ├─ Database/
   │  └─ Klinikum_Stuttgart_Demo.sql        schema + sample data (embedded into the exe)
   ├─ Form*.cs / Form*.Designer.cs / *.resx 15 forms incl. layout and images
   └─ Properties/                           AssemblyInfo, resources, settings
```

| Form | Module | Purpose |
|---|---|---|
| `FormEINGANG` | Gateway | Navigation to the three portals |
| `FormPatientLogin` | Patient | Login, link to registration |
| `FormPatientRegistrierung` | Patient | Create a patient |
| `FormPatientDetail` | Patient | Slot search/booking, history, complaints |
| `FormPatientEinstellung` | Patient | Edit profile |
| `FormDoktorLogin` | Doctor | Login |
| `FormDoktorDetail` | Doctor | Appointment list + patient complaints |
| `FormDoktorEinstellung` | Doctor | Menu window leading to the profile |
| `FormDoktorBearbeitung` | Doctor | Edit profile (specialty, password) |
| `FormMitteilungen` | Doctor | Read hospital announcements |
| `FormSekretariatLogin` | Secretariat | Login |
| `FormSekretariatDetail` | Secretariat | Overview, create slots, send announcements |
| `FormSekretariatDrPanel` | Secretariat | Doctor CRUD |
| `FormSekretariatDrFächer` | Secretariat | Department CRUD |
| `FormSekTerList` | Secretariat | Master appointment list |

---

### ⚠️ Known Limitations (intentional)

This is a learning/demo stage. For real-world use, the following are missing:

* **Plain-text passwords** (`PtPasswort`, `DrPasswort`, `SekrPasswort`) – no hashing, no salts
* **Two queries built with string concatenation** (SQL injection risk): `FormPatientDetail.cs` and `FormDoktorDetail.cs`
* **No foreign keys, indexes or unique constraints** → no referential integrity
* **Legacy data access**: `SQLverbindung.verbindung()` opens a new connection per call, while some call sites close a different instance than the one they opened (cleanup relies on the GC). Demo mode therefore uses `Pooling=False`.
* **No automated tests**, no logging, no async processing
* **German UI only** (no localization)
* Appointment date/time stored as text, doctor matching by name instead of IDs
* Large images are embedded in `.resx` files and bloat the repository

**Reasonable next steps:** password hashing, parameterize the remaining queries, add PK/FK + indexes, introduce a repository layer and tests, add localization.

---

## 🤝 İletişim & Katkı / Kontakt / Contact

Sorularınız, geri bildirimleriniz veya katkılarınız için bir **Issue** veya **Pull Request** açabilirsiniz.
Für Fragen, Feedback oder Beiträge gerne ein **Issue** oder einen **Pull Request** öffnen.
Feel free to open an **issue** or a **pull request** for questions, feedback or contributions. ⭐

---

## 📄 Lizenz / Lisans / License

Dieses Projekt steht unter der [MIT License](./LICENSE). / Bu proje MIT Lisansı ile korunmaktadır. / Distributed under the MIT License.







# =============================================================================


# =============================================================================



















# =============================================================================


# =============================================================================


















# =============================================================================


# =============================================================================




