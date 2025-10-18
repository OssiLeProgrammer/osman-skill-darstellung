# **Das Projekt**

Dieses Projekt stellt mein bisheriges Leben in groben Zügen dar.
Zudem zeigt es meine aktuellen Programmierkenntnisse und einige meiner bisherigen Arbeiten.

---

## **Anleitung**

Da dieses Projekt mit **React** entwickelt wurde, stellen Sie bitte zunächst sicher, dass folgende Voraussetzungen erfüllt sind:

1. **Node.js** ist installiert.
2. **npm** (Node Package Manager) ist installiert.
3. **serve** ist installiert (kann mit `npm install -g serve` installiert werden).
   *„serve“ ist ein Programm, das aus den Build-Dateien einen lokalen Server erstellt.*

### **Start des Projekts:**

Falls alle oben genannten Programme installiert sind, führen Sie bitte folgenden Befehl im Terminal aus:

```bash
npm install # Damit werden die Notwendigen libraries installiert (z.b. Bootstrap)
npm run build
serve -s build
```

> Hinweis: Der Terminalpfad muss sich im Verzeichnis des Projekts befinden (z. B. mittels `cd <Projektpfad>`).

---

## **Aufbau des Programms**

Wie bereits erwähnt, wurde das Programm mit **React** erstellt.
Die zentrale Datei, die die Anwendung startet, ist **index.js**.

Die Website besteht aus **fünf verschiedenen Seiten**, darunter:

* **Home** – Übersicht über meinen bisherigen Lebensweg
* **Qualifikationen** – Darstellung meiner Kenntnisse
* **Projekte** – Präsentation meiner bisherigen Arbeiten
* **Navigation** – Eine Navigationsleiste, die den Wechsel zwischen den Seiten ermöglicht

Der **public**-Ordner ist relativ umfangreich, da er mehrere Bilder und Mediendateien enthält.

Im Verzeichnis **demo/mk2** befindet sich außerdem eine **.wasm**-Datei.
Diese gehört zu einem Projektskript, das einen **Modul-Loader** verwendet.

Ein Modul-Loader wird benötigt, um das dargestellte grafische Programm bei Bedarf entladen zu können – denn das wiederholte Laden desselben Moduls würde unnötige Ressourcen beanspruchen.

Das grafische Programm selbst wurde in **C++ mit OpenGL** entwickelt.
Durch die Nutzung von **WebAssembly (WASM)** kann die Anwendung deutlich schneller ausgeführt werden als eine reine JavaScript-Variante, weshalb sich diese Implementierung besonders lohnt.