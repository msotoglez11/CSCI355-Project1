Web Design Document


Repository:https://github.com/msotoglez11/CSCI355-Project1.git


Part1

1.
Miguel Soto Gonzalez

2. Purpose
To serve as a professional online presence that demonstrates technical skills, showcases academic projects, and tells the story of a well-rounded candidate.  

3. Target audience
- Recruiters and hiring managers in both software engineering and machine learning.  
- Peers, teammates, and the general professional community.

4. Skills highlighted 
Python, Java, C++, JavaScript, HTML & CSS, SQL, Machine Learning, OOP, Data Structures & Algorithms, Prolog, Scheme, Database Design.

5. Projects  
- Database Management System — Java application hosted on AWS EC2-hosted MySQL , multi-stakeholder interface, and error-checking on SQL submission.  
- Software Engineering Project (TransferMarket) — Java OOP application with URL-based web scraping, Admin/User/Guest roles, hashing-based local storage.  
- NY Knicks Web Development Practice — Personal HTML/CSS/JS project; incomplete but was used for practice with this class.

6. Short professional bio
Miguel Soto Gonzalez is a Computer Science undergraduate at Queens College CUNY graduating Summer 2026 with a 3.8 GPA. Born in Spain, raised in London, and educated in New York. A Division II student-athlete and All-Conference First Team awards, now heading to the University of New Hampshire on an athletic scholarship to pursue a Master's degree in Computer Science with a specialization in Machine Learning.

7. Pages
- Index  
- About  
- Projects  
- Athlete  
- Contact

8. Career goal / desired role:  
Software Engineer or Machine Learning Engineer.

9. Technologies and tools:
Python, Java, C++, JavaScript, HTML, CSS, SQL, MySQL, Git, GitHub, VS Code, AWS EC2, OOP design patterns, Machine Learning fundamentals.

10. Achievements and experiences worth highlighting:
- 3.8 GPA at Queens College CUNY  
- ECC All-Conference First Team   
- ECC Scholar Athlete of the Year 
- All-Conference Second Team  
- Athletic scholarship to compete Division I at University of New Hampshire  
- International background 

11. Call-to-action for visitors:
Contact me, get to know me, and view my projects.  


12. Resume / CV:
Included as a downloadable PDF linked on the About page.

**13. Social and professional links:  
- GitHub: github.com/msotoglez11  
- LinkedIn: linkedin.com/in/msotoglzx11- fake. I will need to make a linkedin account soon.
Hopefully this summer 
- Email: miguelsotogonzalezmaga@gmail.com

Part2

1. Overall style
I would like to say clean and professional, not very contrasting colours but the layout gives it a modern portfolio feel. Took inspiration from looking online across portfolios and this color scheme felt the best.


2. Color scheme and reasoning:  

Primary - Deep Purple - `#66498F` 
Secondary - Steel Blue | `#4a7a9b` 
Background -  Light Grey - `#f8fafc` 
Dark Text - Near-Black - `#1a1a2e` 
Muted Text - Gray - `#6b7280` 



3. Fonts 
Poppins (Google Fonts) for all text — headings and body.  
Poppins was used because initially I had not planned to change fonts but it looked bland and 
narrow, I felt like popppins gave it more of a bolder and modern feeling.


4. How design reflects personality and field
I hope the design shows systematic structure which should reflect o my personlity, whislt the color scheme adds a more chill and easygoing feel. I feel like this reflects my personality because I am a very structured person that also doesn't allow to get anxious too easily.


5. Homepage layout
Section 1 that includes -name, role, button links and a portrait
Skills bar 
About preview grid that has two cards 
Projects teaser grid 


6. How project sections are organized visually  
Cards with a cover image, project type label, title, description paragraph, technology tags, and a GitHub link. Three-column grid on desktop. Cards lift slightly on hover.

7. Mobile-friendliness and responsiveness 
I tried making it mobile friendly but the more I tried, the stranger the result came and I did not feel comfortable making it mobile-friendly if I didn't understand the concept of how to do it.

8. Visual hierarchy 
 Page-level H1/H2 
Card titles / section headings (medium, dark)  
 Body copy and descriptions (gray, smaller)  
 Tags and labels (small, colored backgrounds)  
 CTAs (buttons) use contrast — purple fill or purple outline — to stand out without competing with headings.

9. Consistency across pages  
Identical sticky header and footer on every page  
The similar color palette, font, and button styles site-wide are used throughout   
Active nav link highlighted with purple underline on every page  
Section padding and container widths are uniform

10. Accessibility considerations 
- Purple on white and white on purple both meet contrast for normal text  
- alt attributes on all images    
- Error messages are inline and visible (not just color-based) — text reads "Please enter your name" rather than relying on a red border alone  
- Font sizes use rem units, respecting browser zoom preferences

11. Icons, images, and illustrations
Images: portrait photo, project screenshots, YouTube thumbnails, school logos. Images are used to break up text and add visual credibility.  



**12. Design inspirations:**  
- https://queensknights.com/sports/mens-soccer/roster/miguel-soto-gonzalez/4836
- https://www.realmadrid.com/en-US  - My favorite soccer team
- https://www.cdvillanuevadelacanada.com/ -My hometown soccer team from Spain


Part 3

1. Interactive elements  
- Sticky navigation header with active-state link that is shown with underline
- Hover effects on most cards
- Hover effects on nav links and footer links
- Hover states on buttons
- Contact form with real-time validation feedback- error message or submission validation  

2. Contact form: 
The contact form collects Full Name, Email Address, Subject (optional), and Message. On submit, JavaScript validates each required field before any action is taken. If validation fails, inline error messages slide in beneath the relevant field and the input border turns red. If all fields are valid, the button text changes to "Sending…" for a set delay, then the form resets and a green success banner fades in, doesn't actually send the message

3. JavaScript features implemented:
- Form validation  
- Dynamic class toggling like in dark-mode light-mode to trigger CSS animations   
- DOM manipulation for success/error state rendering  

4. User feedback from interactions:* 
- Error state or message in the form  
- Success state in the form    
- Hover feedback on all interactive elements via CSS transitions  

5. How interactivity improves User Experience
Interactivity helps the user feel like they are in control and something is happening and the interactivity in the form prevents submitting form incorrectly with no response.

Information and Organization




Home (first impression + skills snapshot+ many links to latter pages)
  
About (background, education, full skills breakdown)
  
Projects (evidence of technical ability)
  
Athlete (character, discipline)
  
Contact (action)

Each page is independently accessible via the nav bar, but the homepage also links directly to About, Projects, and Contact, so a visitor who lands on Home can reach any key section in one click.

---

Visual Design — Wireframes

Home Page
```
┌─────────────────────────────────────────────────────────┐
│  MIGUEL SOTO GONZALEZ.          Home About Projects ... │   sticky nav
├─────────────────────────────────────────────────────────┤
│                                                         │
│   Hello, I'm Miguel...          ┌──────────────┐        │
│   MIGUEL SOTO GONZALEZ          │              │        │
│   CS Graduate & Athlete    →    │   Portrait   │        │
│                                 │    Photo     │        │
│   [View Projects] [Contact]     └──────────────┘        │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Python  Java  C++  JavaScript  HTML/CSS  ML  SQL  ...  │  skills bar
├─────────────────────────────────────────────────────────┤
│                                                         │
│  A little about me...                                   │
│  ┌──────────────────────┐  ┌──────────────────────┐     │
│  │<img>International    │  │<img>Student Athlete  │     │
│  │     Background       │  │                      │     │
│  │  [Learn More]        │  │  [Learn More]        │     │
│  └──────────────────────┘  └──────────────────────┘     │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Some Projects                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  MySQL   │  │Transfer  │  │  Knicks  │              │
│  │  DB Mgmt │  │  Market  │  │ Website  │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│              [See All Projects]                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  MIGUEL SOTO GONZALEZ.   Home  About  Projects  ...     │  footer
└─────────────────────────────────────────────────────────┘


About Page

┌─────────────────────────────────────────────────────────┐
│  MIGUEL SOTO GONZALEZ.          Home About Projects ... │
├─────────────────────────────────────────────────────────┤
│              About Me                                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌────────────┐   Hi, I'm Miguel                        │
│  │  Portrait  │   Bio paragraph 1...                    │
│  │            │   Bio paragraph 2...                    │
│  │ [Contact]  │   Bio paragraph 3...                    │
│  │Download CV│                                         │
│  └────────────┘   Born in Spain  Raised in London  ...  │
│   (sticky)                                              │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Education Timeline                                     │
│  │                                                      │
│  ├── 2026–2027  Masters CS — UNH                        │
│  ├── 2023–2026  BS CS — Queens College (3.8 GPA)        │
│  ├── 2019–2022  Secondary — UK & Spain                  │
│  └── 2004–2018  Early Education                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Skills & Technologies                                  │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐         │
│  │Programming │  │    Web     │  │ Concepts & │         │
│  │ Languages  │  │   Tech     │  │ Paradigms  │         │
│  └────────────┘  └────────────┘  └────────────┘         │
│                  ┌────────────┐                         │
│                  │ Tools&Other│                         │
│                  └────────────┘                         │
└─────────────────────────────────────────────────────────┘


 Projects Page

┌─────────────────────────────────────────────────────────┐
│  MIGUEL SOTO GONZALEZ.          Home About Projects ... │
├─────────────────────────────────────────────────────────┤
│  My Projects (hero banner)                              │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐            │
│  │  [image]  │  │  [image]  │  │  [image]  │            │
│  │  DB Mgmt  │  │ TransferM │  │  Knicks   │            │
│  │  System   │  │  Market   │  │  Website  │            │
│  │           │  │           │  │           │            │
│  │ SQL MySQL │  │ Java OOP  │  │ HTML CSS  │            │
│  │View GitHub│  │View GitHub│  │View GitHub│            │
│  └───────────┘  └───────────┘  └───────────┘            │
│                                                         │
└─────────────────────────────────────────────────────────┘


 Contact Page
┌─────────────────────────────────────────────────────────┐
│  MIGUEL SOTO GONZALEZ.          Home About Projects ... │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────────────────────┐  ┌─────────────────┐  │
│  │  Send a Message              │  │ Connect With Me │  │
│  │  All fields are required.    │  │  GitHub         │  │
│  │                              │  │  LinkedIn       │  │
│  │  Full Name  [          ]     │  │  Email          │  │
│  │  Email      [          ]     │  ├─────────────────┤  │
│  │  Subject    [          ]     │  │   Currently     │  │
│  │  Message    [          ]     │  │  - New York     │  │
│  │             [          ]     │  │  - Queens CUNY  │  │
│  │                              │  │  - Div II Soccer│  │
│  │  [    Send Message     ]     │  │  - UNH Masters  │  │
│  └──────────────────────────────┘  └─────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘


Technical Overview

| Concern | Approach |
|---|---|
| Languages | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Poppins (400, 600, 700, 800) |
| Hosting | GitHub Pages |
| CSS Architecture | Single shared stylesheet (`styles.css`) |
| JavaScript | Single script file (`script.js`), no frameworks or libraries |
| Images | Local files (jpg, png) |
| Form backend | Dummy (front-end only) — can be upgraded to Formspree/EmailJS |
| Version control | Git / GitHub |

**File structure:**
```
project1/
├── index.html
├── about.html
├── projects.html
├── athlete.html
├── contact.html
├── styles.css
├── script.js
├── portait.jpg
├── spain.jpg
├── sports1.jpg
├── mysql.png
├── transfermarket.png
├── KNICKS1.png
├── qc-logo.png
├── unh-logo.jpg
├── yt-link1.jpg
└── yt-link2.jpg


## External Resources


| Google Fonts — Poppins | https://fonts.google.com/specimen/Poppins | Site-wide typography |
| GitHub Pages Docs | https://docs.github.com/en/pages | Hosting |
| MDN Web Docs | https://developer.mozilla.org | HTML/CSS/JS reference |
| Brittany Chiang Portfolio | https://brittanychiang.com | Design inspiration |
| Josh Comeau Portfolio | https://www.joshwcomeau.com | Design inspiration |



## Timeline / Project Milestones

| Milestone | Description | Status |
|---|---|---|
| 1. Planning | Answer all design doc questions, sketch wireframes, get inspirations|  Complete |
| 2. HTML Structure | Build all 5 pages with semantic HTML |  Complete |
| 3. CSS Styling | Full stylesheet — layout, typography, color, cards |  Complete |
| 4. Athlete Page | Stats timeline, career cards, highlights grid |  Complete |
| 5. Projects Page | Full project cards with descriptions and tags |  Complete |
| 6. Contact Form | Form layout and validation JS |  Complete |
| 7. Interactivity | Animations, error states, success banner, form | Complete 
| 8. Responsiveness | Media queries for mobile breakpoints | 🔄 In Progress |
| 9. GitHub Pages | Deploy and verify live site | ⬜ Pending |
