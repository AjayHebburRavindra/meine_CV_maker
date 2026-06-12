import type { CvData } from "./cvTypes";

export const defaultCv: CvData = {
  personal: {
    name: "Ajay Hebbur Ravindra",
    contacts: [
      {
        id: "contact-location",
        type: "location",
        label: { en: "Location", de: "Standort" },
        value: { en: "Erlangen, Germany", de: "Erlangen, Deutschland" },
        url: "",
        enabled: true
      },
      {
        id: "contact-email",
        type: "email",
        label: { en: "Email", de: "E-Mail" },
        value: { en: "iamajayhr@gmail.com", de: "iamajayhr@gmail.com" },
        url: "",
        enabled: true
      },
      {
        id: "contact-phone",
        type: "phone",
        label: { en: "Phone", de: "Telefon" },
        value: { en: "+49 15906400934", de: "+49 15906400934" },
        url: "",
        enabled: true
      },
      {
        id: "contact-linkedin",
        type: "linkedin",
        label: { en: "LinkedIn", de: "LinkedIn" },
        value: { en: "Ajay Hebbur Ravindra", de: "Ajay Hebbur Ravindra" },
        url: "https://www.linkedin.com/in/ajay-hebbur-ravindra-3090b9170/",
        enabled: true
      },
      {
        id: "contact-github",
        type: "github",
        label: { en: "GitHub", de: "GitHub" },
        value: { en: "Ajay Hebbur Ravindra", de: "Ajay Hebbur Ravindra" },
        url: "https://github.com/AjayHebburRavindra?tab=repositories",
        enabled: true
      },
      {
        id: "contact-scholar",
        type: "scholar",
        label: { en: "Google Scholar", de: "Google Scholar" },
        value: { en: "Ajay Hebbur Ravindra", de: "Ajay Hebbur Ravindra" },
        url: "",
        enabled: false
      }
    ]
  },
  objective: {
    en: "A performance-driven Master's student in Electromobility-ACES specializing in AI in Autonomous Driving and Sustainable Mobility & Production Technology, eager to contribute and gain valuable skills and industry insight. I am passionate about learning and committed to continually expanding my technical knowledge. With a strong interest in innovation and practical application, I thrive in dynamic environments where I can actively support ongoing projects while developing both personally and professionally.",
    de: "Leistungsorientierter Masterstudent im Studiengang Electromobility-ACES mit Spezialisierung auf KI im autonomen Fahren sowie nachhaltige Mobilität und Produktionstechnologie. Ich bin motiviert, praktische Beiträge zu leisten, wertvolle Fähigkeiten aufzubauen und Einblicke in die Industrie zu gewinnen. Mit großem Interesse an Innovation und praktischer Anwendung arbeite ich gerne in dynamischen Umgebungen, in denen ich laufende Projekte aktiv unterstützen und mich persönlich sowie fachlich weiterentwickeln kann."
  },
  experience: [
    {
      id: "exp-thesis",
      city: { en: "Erlangen", de: "Erlangen" },
      date: { en: "Aug 2025 – Present", de: "Aug. 2025 – heute" },
      role: { en: "Master's Thesis Researcher", de: "Masterand / Forschungsmitarbeiter" },
      company: "Friedrich-Alexander University of Erlangen-Nuremberg",
      project: {
        en: "Comparative Evaluation of SLAM Algorithms for Precise Ultrasound Probe Tracking",
        de: "Vergleichende Bewertung von SLAM-Algorithmen zur präzisen Verfolgung einer Ultraschallsonde"
      },
      bullets: [
        {
          en: "Comparing three state-of-the-art SLAM algorithms (RTAB-MAP, ORB-SLAM, VINS-FUSION) for accurate ultrasound probe localization during dynamic ultrasound measurements",
          de: "Vergleich von drei modernen SLAM-Algorithmen (RTAB-MAP, ORB-SLAM, VINS-FUSION) zur präzisen Lokalisierung einer Ultraschallsonde während dynamischer Ultraschallmessungen"
        },
        {
          en: "Implementing SLAM-based trajectory estimation and mapping using Python, ROS, and Gazebo simulation environments",
          de: "Implementierung SLAM-basierter Trajektorienschätzung und Kartierung mit Python, ROS und Gazebo-Simulationsumgebungen"
        },
        {
          en: "Evaluating localization accuracy, trajectory drift, computational efficiency, robustness, and repeatability using quantitative performance metrics",
          de: "Bewertung von Lokalisierungsgenauigkeit, Trajektoriendrift, Recheneffizienz, Robustheit und Wiederholbarkeit anhand quantitativer Leistungsmetriken"
        },
        {
          en: "Estimating error metrics based on nearest neighbour search method through 3D ground truth modelling",
          de: "Schätzung von Fehlermetriken auf Basis der Nearest-Neighbour-Suche mithilfe einer 3D-Ground-Truth-Modellierung"
        },
        {
          en: "Tools used: Python, ROS 2, Blender, CloudCompare, Git, LaTeX",
          de: "Verwendete Tools: Python, ROS 2, Blender, CloudCompare, Git, LaTeX"
        }
      ]
    },
    {
      id: "exp-radar",
      city: { en: "Erlangen", de: "Erlangen" },
      date: { en: "Sep 2024 – Apr 2025", de: "Sep. 2024 – Apr. 2025" },
      role: { en: "Research Internship", de: "Forschungspraktikum" },
      company: "Friedrich-Alexander University of Erlangen-Nuremberg",
      department: { en: "Institute of Microwaves and Photonics - LHFT", de: "Lehrstuhl für Hochfrequenztechnik - LHFT" },
      project: {
        en: "Project - Comparison of RADAR-based trajectory estimation using point cloud and OGM data",
        de: "Projekt – Vergleich der RADAR-basierten Trajektorienschätzung mithilfe von Punktwolken- und OGM-Daten"
      },
      bullets: [
        {
          en: "Conducted a comprehensive comparison of standalone sensors (LiDAR, RADAR, and Occupancy Grid Map) for trajectory estimation using odometry as the reference, focusing on performance under adverse weather conditions",
          de: "Durchführung eines umfassenden Vergleichs einzelner Sensoren (LiDAR, RADAR und Occupancy Grid Map) zur Trajektorienschätzung mit Odometrie als Referenz, mit Fokus auf Leistung bei ungünstigen Wetterbedingungen"
        },
        {
          en: "Implemented the Iterative Closest Point (ICP) algorithm for trajectory estimation in Simultaneous Localization and Mapping (SLAM) applications",
          de: "Implementierung des Iterative-Closest-Point-Algorithmus (ICP) zur Trajektorienschätzung in SLAM-Anwendungen"
        },
        {
          en: "Analyzed sensor drift, point cloud matching accuracy, and computation time to evaluate the reliability and efficiency of each method",
          de: "Analyse von Sensordrift, Punktwolken-Matching-Genauigkeit und Rechenzeit zur Bewertung der Zuverlässigkeit und Effizienz der einzelnen Methoden"
        },
        {
          en: "Assessed the strengths and limitations of each sensor in challenging environments and proposed enhancements to improve localization accuracy and robustness",
          de: "Bewertung der Stärken und Grenzen einzelner Sensoren in anspruchsvollen Umgebungen sowie Vorschläge zur Verbesserung von Lokalisierungsgenauigkeit und Robustheit"
        },
        {
          en: "Achieved LiDAR-based trajectory accuracy within a 20-meter range; improved Occupancy Grid Map point cloud alignment by 20% through advanced image-based feature extraction techniques",
          de: "Erzielung einer LiDAR-basierten Trajektoriengenauigkeit innerhalb eines 20-Meter-Bereichs; Verbesserung der Punktwolkenausrichtung der Occupancy Grid Map um 20 % durch fortgeschrittene bildbasierte Feature-Extraktion"
        },
        { en: "Tools used: MATLAB, LaTeX", de: "Verwendete Tools: MATLAB, LaTeX" }
      ]
    },
    {
      id: "exp-vts",
      city: { en: "Herzogenaurach", de: "Herzogenaurach" },
      date: { en: "May 2024 – Jul 2024", de: "Mai 2024 – Juli 2024" },
      role: { en: "Working Student - Software Developer", de: "Werkstudent – Softwareentwicklung" },
      company: "Schaeffler AG",
      project: { en: "Project - Valve Train Systems", de: "Projekt – Valve Train Systems" },
      bullets: [
        {
          en: "Designed sequence diagrams for Valve Train Systems using Enterprise Architect, ensuring alignment with functional safety standards",
          de: "Erstellung von Sequenzdiagrammen für Ventiltriebssysteme mit Enterprise Architect unter Berücksichtigung funktionaler Sicherheitsstandards"
        },
        {
          en: "Analyzed MATLAB/Simulink models and their corresponding test cases, and systematically translated them into architectural models within Enterprise Architect for optimized system integration",
          de: "Analyse von MATLAB/Simulink-Modellen und zugehörigen Testfällen sowie systematische Übertragung in Architekturmodelle innerhalb von Enterprise Architect zur optimierten Systemintegration"
        },
        {
          en: "Managed development models and technical documentation using Windchill 9.1, maintaining accuracy in version control and supporting efficient project workflows",
          de: "Verwaltung von Entwicklungsmodellen und technischer Dokumentation mit Windchill 9.1 zur Sicherstellung genauer Versionskontrolle und effizienter Projektabläufe"
        },
        { en: "Tools used: Enterprise Architect, MATLAB/Simulink, Windchill", de: "Verwendete Tools: Enterprise Architect, MATLAB/Simulink, Windchill" }
      ]
    },
    {
      id: "exp-irws",
      city: { en: "Herzogenaurach", de: "Herzogenaurach" },
      date: { en: "Feb 2023 – Jan 2024", de: "Feb. 2023 – Jan. 2024" },
      role: { en: "Working Student - Software Developer", de: "Werkstudent – Softwareentwicklung" },
      company: "Schaeffler AG",
      project: { en: "Project - Intelligent Rear Wheel Steering Systems", de: "Projekt – Intelligent Rear Wheel Steering Systems" },
      bullets: [
        {
          en: "Designed and developed models for the new architecture version 16 using company-specific technology from the previous architecture version 15.1 for better functionality and optimization in Enterprise Architect",
          de: "Entwurf und Entwicklung von Modellen für die neue Architekturversion 16 auf Basis unternehmensspezifischer Technologien der Vorgängerversion 15.1 zur Verbesserung von Funktionalität und Optimierung in Enterprise Architect"
        },
        {
          en: "Verified model synchronization using dSpace SystemDesk and validated ARXML files through Beyond Compare for different component identifiers",
          de: "Validierung der Modellsynchronisation mit dSpace SystemDesk sowie Prüfung von ARXML-Dateien mit Beyond Compare für unterschiedliche Komponentenkennungen"
        },
        {
          en: "Prepared technical documentation of changes, bugs, and fixes involving the new company-specific package through Confluence",
          de: "Erstellung technischer Dokumentation zu Änderungen, Fehlern und Korrekturen im Zusammenhang mit dem neuen unternehmensspezifischen Paket über Confluence"
        },
        { en: "Tools used: Enterprise Architect, SystemDesk, Beyond Compare, Windchill", de: "Verwendete Tools: Enterprise Architect, SystemDesk, Beyond Compare, Windchill" }
      ]
    },
    {
      id: "exp-clearquote",
      city: { en: "Bengaluru, India", de: "Bengaluru, Indien" },
      date: { en: "Apr 2019 – Jul 2022", de: "Apr. 2019 – Juli 2022" },
      role: { en: "Automotive Data Engineer", de: "Automotive Data Engineer" },
      company: "Clearquote India Pvt Ltd",
      project: {
        en: "Project – AI-Based Automated Vehicle Panel & Damage Grade Detection",
        de: "Projekt – KI-basierte automatisierte Erkennung von Fahrzeugkarosserieteilen und Schadensgraden"
      },
      bullets: [
        {
          en: "Developed technical manuals for various SUV models, focusing on external panel detection using AutoCAD and VGG Annotator",
          de: "Entwicklung technischer Handbücher für verschiedene SUV-Modelle mit Schwerpunkt auf der Erkennung externer Karosserieteile mit AutoCAD und VGG Annotator"
        },
        {
          en: "Annotated automotive images and validated damage grade metrics using Python scripts to ensure that external panels and damages are accurately assigned to their respective attributes",
          de: "Annotation von Fahrzeugbildern und Validierung von Schadensgraden mithilfe von Python-Skripten, um Karosserieteile und Schäden präzise den jeweiligen Attributen zuzuordnen"
        },
        {
          en: "Analyzed annotated images using a company-specific model, evaluating confusion matrices across various vehicle classes and improving detection accuracy from 96% to 98%",
          de: "Analyse annotierter Bilder mit einem unternehmensspezifischen Modell, Auswertung von Konfusionsmatrizen über verschiedene Fahrzeugklassen und Verbesserung der Erkennungsgenauigkeit von 96 % auf 98 %"
        },
        {
          en: "Trained auto workshop employees on the utilization of diagnostic tools to extract more detailed data, enabling detection improvements and enhancing model performance",
          de: "Schulung von Werkstattmitarbeitern im Einsatz von Diagnosetools zur Gewinnung detaillierterer Daten, wodurch Erkennungsverbesserungen und eine höhere Modellleistung ermöglicht wurden"
        },
        { en: "Tools used: AutoCAD, CVAT, VGG Annotator, JSON, Sublime Text", de: "Verwendete Tools: AutoCAD, CVAT, VGG Annotator, JSON, Sublime Text" }
      ]
    }
  ],
  education: [
    {
      id: "edu-fau",
      date: { en: "Nov 2022 – Current", de: "Nov. 2022 – aktuell" },
      institution: { en: "Friedrich-Alexander University of Erlangen-Nuremberg", de: "Friedrich-Alexander-Universität Erlangen-Nürnberg" },
      degree: { en: "M.Sc. in Electromobility-ACES", de: "M.Sc. in Elektromobilität-ACES" },
      bullets: [
        {
          en: "Coursework: Algorithm, Programming and Data Representation, Autonomous Systems from Research to Product, Virtual Vision, Selected Topics in Vehicle Electrification, Laboratory MATLAB, Machine Learning for Engineers, Inertial Sensor Fusion, Connected Mobility and Autonomous Driving",
          de: "Kurse: Algorithmen, Programmierung und Datenrepräsentation; Autonome Systeme: Von der Forschung zum Produkt; Virtual Vision; Ausgewählte Themen zur Fahrzeug-Elektrifizierung; MATLAB-Labor; Machine Learning for Engineers; Inertial Sensor Fusion; Connected Mobility and Autonomous Driving"
        }
      ]
    },
    {
      id: "edu-svce",
      date: { en: "May 2015 – May 2019", de: "Mai 2015 – Mai 2019" },
      institution: { en: "Sri Venkateshwara College of Engineering", de: "Sri Venkateshwara College of Engineering" },
      degree: { en: "Bachelor of Engineering - Mechanical Engineering", de: "Bachelor of Engineering – Maschinenbau" },
      bullets: [
        { en: "Member of SAE (Society of Automotive Engineers) and participated in SAE-TIFAN", de: "Mitglied der SAE (Society of Automotive Engineers) und Teilnahme an SAE-TIFAN" },
        { en: "Final Year Project and Research on: Design and Fabrication of Hybrid Exhaust Ventilator Turbine and Solar Tracking Mechanism Using RTC (Real Time Count)", de: "Abschlussprojekt und Forschung: Konstruktion und Bau einer hybriden Abluftventilator-Turbine mit solarbetriebenem Nachführmechanismus mithilfe von RTC (Real Time Count)" },
        { en: "Additional project: Autonomous Robot with Microcontroller for Plant Health Condition Analysis", de: "Zusätzliches Projekt: Autonomer Roboter mit Mikrocontroller zur Analyse des Pflanzenzustands" }
      ]
    }
  ],
  skills: [
    {
      id: "skill-programming",
      label: { en: "Programming", de: "Programmierung" },
      value: {
        en: "Python (Frameworks: NumPy, Pandas, Matplotlib, OpenCV), MATLAB (Toolboxes: Image Processing, Computer Vision), ROS",
        de: "Python (Frameworks: NumPy, Pandas, Matplotlib, OpenCV), MATLAB (Toolboxen: Image Processing, Computer Vision), ROS"
      }
    },
    {
      id: "skill-tools",
      label: { en: "Software & Tools", de: "Software & Tools" },
      value: {
        en: "Enterprise Architect, SystemDesk, AutoSAR, UML, SysML, AnyLogic, Jupyter Notebook, Visual Studio Code, Sublime Text",
        de: "Enterprise Architect, SystemDesk, AutoSAR, UML, SysML, AnyLogic, Jupyter Notebook, Visual Studio Code, Sublime Text"
      }
    },
    {
      id: "skill-docs",
      label: { en: "Documentation & Visualization", de: "Dokumentation & Visualisierung" },
      value: {
        en: "LaTeX, Microsoft Visio, GitHub, Confluence",
        de: "LaTeX, Microsoft Visio, GitHub, Confluence"
      }
    }
  ],
  languages: {
    en: "English (C2), German (B1)",
    de: "Englisch (C2), Deutsch (B1)"
  },
  customSections: [],
  settings: {
    footerName: "Ajay Hebbur Ravindra",
    showToday: true,
    templateName: "German-style compact academic CV",
    sections: {
      objective: { enabled: true, title: { en: "Objective", de: "Zielsetzung" } },
      experience: { enabled: true, title: { en: "Experience", de: "Erfahrung" } },
      education: { enabled: true, title: { en: "Education", de: "Bildung" } },
      skills: { enabled: true, title: { en: "Technical Skills", de: "Technische Kenntnisse" } },
      languages: { enabled: true, title: { en: "Languages", de: "Sprachen" } }
    }
  }
};
