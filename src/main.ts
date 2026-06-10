import {
  ApplicationConfig,
  Component,
  provideAppInitializer,
} from "@angular/core";
import { Injectable } from "@angular/core";

import { bootstrapApplication } from "@angular/platform-browser";
// import data from '../public/Resume/resumename.json';
import { marked, Renderer } from "marked";
import { compileClassDebugInfo } from "@angular/compiler";
import { Title } from "@angular/platform-browser";
import jsPDF from "jspdf";
import { Observable } from "rxjs";
import { appConfig } from "./app/app.config";
import { BehaviorSubject } from "rxjs";

export enum ResumeType {
  GameDesigner = "GameDesigner",
  GameDeveloper = "GameDeveloper",
  SoftwareEngineer = "SoftwareEngineer",
}

@Component({
  selector: "app-header",
  template: `
    <div class="no-print">
      <div class="title">
        <table style="width: 100%;">
          <tr>
            <td style="width: 1em"></td>
            <td class="tableImage">
              <div>
                <a href="index.html"
                  ><img
                    class="returntohome"
                    src="Logos/TreadTheDawnLogoShipOnlyDuplicate-export.png"
                    alt="TTDG logo"
                /></a>
              </div>
            </td>
            <td style="text-align: left">
              <div>
                <h1>Tread the Dawn Games</h1>
                <p>An independent one-man-show developing games with Godot.</p>
              </div>
            </td>
            <td style="text-align: right">
              <div>
                <ul class="horizontalList">
                  <li style="display: block">
                    <a href="https://treadthedawngames.itch.io" target="_blank"
                      ><img
                        src="Logos/itchio-textless-black.svg"
                        class="blackIcon"
                    /></a>
                  </li>
                  <li style="display: block">
                    <a
                      href="https://github.com/TreadTheDawnGames"
                      target="_blank"
                      ><img src="Logos/github-mark.svg" class="blackIcon"
                    /></a>
                  </li>
                  <li style="display: block">
                    <a
                      href="https://www.linkedin.com/in/caspian-tyler/"
                      target="_blank"
                      ><img src="Logos/LI-In-Bug.png" class="blackIcon"
                    /></a>
                  </li>
                </ul>
              </div>
            </td>
          </tr>
        </table>
      </div>
    </div>
  `,
})
export class Header {}

@Component({
  selector: "proj-nav-bar",
  template: `
    <div class="barThing no-print">
      <ul class="horizontalList">
        @for (item of navBar; track item) {
            <li class="barItem">
              <a href="{{ item.url }}" target="_blank" class="barButton">{{
                stripLabels(item.name)
              }}</a>
            </li>
        }
      </ul>
    </div>
  `,
})
export class ProjectsNavBar {
  data: any;
  projects: any[];
  navBar: any[];


  constructor(readonly dataService: DataService) {
    this.data = this.dataService.resumedata;
    this.navBar = this.data.navBarItems
    this.projects = this.data.projects.slice(0, 10);
  }

  prefixes = ["Open Source: ", "Prototype: "];

  stripLabels(s: string): string {
    this.prefixes.forEach((prefix) => {
      if (s.startsWith(prefix)) {
        s = s.slice(prefix.length);
      }
    });
    return s;
  }
}

@Component({
  selector: "app-about-me",
  template: `
    <table>
      <td class="print-only" style="width: 125%;">
        <div class="print-only">
          <h1>Caspian Tyler</h1>
          <h2>{{ data.info.label }}</h2>
          <p></p>
          <ul style="display: inline;">
            <li>Jacksonville, FL</li>
            <li>Caspian&#64;treadthedawn.games</li>
            <li>
              <img
                src="Logos/LI-In-Bug.png"
                style="float:left; width: 1em; margin-right:0.25em;"
              />
              LinkedIn.com/in/caspian-tyler/
            </li>
            <li>
              <img
                src="Logos/github-mark.svg"
                style="float:left; width: 1em; margin-right:0.25em"
              />
              GitHub.com/TreadTheDawnGames
            </li>
            <li>
              <img
                src="Logos/itchio-textless-black.svg"
                style="float:left; width: 1em; margin-right:0.25em"
              />
              TreadThedawnGames.itch.io
            </li>
          </ul>
        </div>
      </td>

      <div class="no-print" style="margin-bottom: 1em;"></div>
      <td>
        <div class="no-print" style="display:flex; justify-content: center;">
          <ul
            class="horizontalList"
            style="display: flex;
    gap: 16px; 
    align-items: center;"
          >
            <label class="ResumeRadioButtons">
              <input
                type="radio"
                name="choice"
                value="b"
                checked
                (change)="service.switchResume(ResumeType.GameDesigner)"
              />
              Game Designer
            </label>

            <label class="ResumeRadioButtons">
              <input
                type="radio"
                name="choice"
                value="b"
                (change)="service.switchResume(ResumeType.GameDeveloper)"
              />
              Game Developer
            </label>
            <label class="ResumeRadioButtons">
              <input
                type="radio"
                name="choice"
                value="b"
                (change)="service.switchResume(ResumeType.SoftwareEngineer)"
              />
              Software Engineer
            </label>
          </ul>
        </div>
        <div class="AboutMeDiv">
          <h2 style="margin-bottom: 0px;">Summary</h2>
          <p style="margin-top: 0px;">
            {{ data.info.brief }}
          </p>
        </div>

        <div class="AboutMeDiv">
          <h2 style="margin-bottom: 0px;">Skills</h2>
          <ul class="horizontalList">
            @for (ss of skillsets; track ss) {
              <li class="barItem">
                <p style="margin-right: 2em; margin-top: 0px;">
                  <b>{{ ss.name }}</b
                  >: {{ createKeywords(ss.skills) }}
                </p>
              </li>
            }
          </ul>
        </div>
      </td>
    </table>
  `,
})
export class AboutMe {
  data: any;
  skillsets: any[];
  service: DataService;
  ResumeType = ResumeType;

  constructor(readonly dataService: DataService) {
    this.data = this.dataService.resumedata;
    this.skillsets = this.data.skills.sets;
    this.service = dataService;
    this.service.resumeData$.subscribe((data) => {
      this.data = data;
      this.skillsets = this.data.skills.sets;
    });
  }

  createKeywords(keywords: string[]): string {
    let s: string = "";

    for (let i = 0; i < keywords.length; i++) {
      s += keywords[i];
      if (i < keywords.length - 1) {
        s += ", ";
      }
    }
    return s;
  }
}

@Component({
  selector: "employment",
  template: `
    <div>
      <h2>Professional Experience</h2>

      @for (job of employment; track job) {
        <div style="break-inside: avoid;">
          <h3>
            <a
              href="{{ job.url }}"
              target="_blank"
              class="ProjectTitle bi bi-link LinkText"
              >{{ job.employer }} {{ createDate(job.start, job.end) }}</a
            >
          </h3>

          <h4><i [innerHTML]="parseMarkdown(job.position)"></i></h4>
          <p [innerHTML]="parseMarkdown(job.summary)"></p>
          <ul>
            @for (h of job.highlights; track h) {
              <li [innerHTML]="parseMarkdown(h)"></li>
            }
          </ul>
          <hr />
        </div>
      }
    </div>
  `,
})
export class Employment {
  employment: any[];
  data: any;
  constructor(readonly dataService: DataService) {
    this.data = this.dataService.resumedata;
    this.employment = this.data.employment.history;
    this.dataService.resumeData$.subscribe((data) => {
      this.data = data;
      this.employment = this.data.employment.history;
    });
  }

  createDate(s?: string, e?: string): string {
    if (!s || s == "") {
      return "";
    }
    let out: string = "";
    let start: Date = new Date(s);
    const year = start.getFullYear().toString();
    const month = (start.getMonth() + 1).toString().padStart(2, "0").toString();

    out = "| " + month + "/" + year;
    if (e != null && e != undefined) {
      let end: Date = new Date(e); // ✅ Create end Date object
      const endYear = end.getFullYear().toString(); // ✅ Use end date
      const endMonth = (end.getMonth() + 1)
        .toString()
        .padStart(2, "0")
        .toString(); // ✅ Use end date
      if (endYear == year && endMonth == month) {
        return out;
      }

      out += " - " + endMonth + "/" + endYear;
    } else {
      out += " - present";
    }

    return out;
  }

  fixHtml(s: string | Promise<string>): string {
    if (s instanceof Promise) {
      s.then((value) => {
        return this.fixHtml(value);
      });
      return "";
    }

    s = s.replace("<p>", "");
    s = s.replace("</p>", "");
    s = s.replace("<a href", '<a target="_blank" href');

    return s;
  }

  parseMarkdown(s: string) {
    if (s.includes(" - ")) {
      return this.fixHtml(marked.parse(s));
    } else {
      return this.fixHtml(marked.parseInline(s));
    }
  }
}

@Component({
  selector: "app-projects",
  template: `
    <div>
      <h2>Projects</h2>

      @for (project of projects; track project) {
        <div style="break-inside: avoid;">
          <h3 class="bi bi-link LinkText">
            <a href="{{ project.url }}" target="_blank" class="ProjectTitle"
              >{{ project.title }}
              {{ createDate(project.start, project.end) }}</a
            >
          </h3>

          <h4><i [innerHTML]="parseMarkdown(project.role)"></i></h4>
          <p [innerHTML]="parseMarkdown(project.summary)"></p>

          <ul>
            @for (h of project.highlights; track h) {
              <li [innerHTML]="parseMarkdown(h)"></li>
            }
          </ul>

          <p style="font-size:0.75em;">
            {{ createKeywords(project.keywords) }}
          </p>

          <div
            class="no-print"
            style="display: flex; justify-content: left; overflow-x: auto; align-items: center;"
          >
            @for (media of project.media; track media) {
              <div>
                @if (mediaIsVideo(media.url)) {
                  <div
                    style="display: grid; margin-right: 1em"
                    title="{{ media.caption }}"
                    (click)="this.onClick(project, media)"
                  >
                    <div style="grid-area: 1 / 1">
                      <img
                        style="height: 200px; width: auto"
                        src="ProjectMedia/{{ media.thumbnail }}"
                      />
                    </div>
                    <div style="grid-area: 1 / 1; cursor: pointer">
                      <div
                        style="
                            position: relative;
                            top: 50%;
                            left: 50%;
                            transform: translate(-50%, -50%);
                            background: rgba(0, 0, 0, 0.6);
                            border-radius: 50%;
                            width: 48px;
                            height: 48px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            pointer-events: none;
                          "
                      >
                        <span style="color: white; font-size: 1.5em">▶︎</span>
                      </div>
                    </div>
                  </div>
                } @else {
                  <img
                    style="height: 200px; width: auto; cursor: pointer; margin-right: 1em;"
                    src="ProjectMedia/{{ media.url }}"
                    title="{{ media.caption }}"
                    (click)="this.onClick(project, media)"
                  />
                }
              </div>
            }
          </div>

          <hr />
        </div>
      }
    </div>

    <dialog>
      <button
        style="position: absolute; top: 0.5em; right: calc(1em + 2px);"
        (click)="closeDialog()"
      >
        Close</button
      ><br />
      <div style="display: flex;">
        @if (this.currProject != null && this.currProject.media.length > 1) {
          <button (click)="iterateMedia(-1)"><</button>
        }

        @if (mediaIsVideo(currentMediaImage())) {
          <video
            controls=""
            autoplay=""
            style="max-height: 66vh; max-width: 66vw; padding-left: 0.5em; padding-right: 0.5em;"
            poster="{{ currentMediaThumbnail() }}"
          >
            <source type="video/mp4" src="{{ currentMediaImage() }}" />
          </video>
        } @else {
          <img
            style="max-height: 66vh; max-width: 66vw; padding-left: 0.5em; padding-right: 0.5em;"
            src="{{ currentMediaImage() }}"
          />
        }

        @if (this.currProject != null && this.currProject.media.length > 1) {
          <button (click)="iterateMedia(1)">></button>
        }
      </div>
      <div style="text-align: center; font-style: italic; padding-top: 0.5em;">
        {{ currentMediaDescription() }}
      </div>
    </dialog>
  `,
})
export class Projects {
  data: any;
  projects: any[];
  currProject: any;
  currMedia: any;

  constructor(readonly dataService: DataService) {
    this.data = this.dataService.resumedata;
    this.projects = this.data.projects;
    this.dataService.resumeData$.subscribe((data) => {
      this.data = data;
      this.projects = this.data.projects;
    });
  }

  onClick(project: any, media: any): void {
    //open dialog

    this.currProject = project;
    this.currMedia = media;
    const dialog = document.querySelector("dialog") as HTMLDialogElement;

    //Claude
    dialog.addEventListener(
      "click",
      (e: MouseEvent) => {
        //gets the rect of the dialog
        const rect = dialog.getBoundingClientRect();
        //compares the event (click) location to the rect bounding box
        const clickedOutside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        //and if it is outside, closes the dialog
        if (clickedOutside) this.closeDialog();
      },
      { once: true },
    ); // then removes itself after the first backdrop click

    dialog.showModal();
    // console.log(JSON.stringify({ media }, null, 2));
    if (this.mediaIsVideo(media.url)) {
      const video = dialog.querySelector("video") as HTMLVideoElement;
      video.src = "ProjectMedia/" + this.currMedia.url;
      video.load();
    }
  }

  //Claude
  closeDialog(): void {
    const dialog = document.querySelector("dialog") as HTMLDialogElement;
    dialog.close();
    const video = dialog.querySelector("video") as HTMLVideoElement;
    video?.pause();
  }

  iterateMedia(direction: number): void {
    var currProjMedia: any[] = this.currProject.media;
    this.onClick(
      this.currProject,
      currProjMedia[
        this.wrapNumber(
          currProjMedia.indexOf(this.currMedia) + Math.sign(direction),
          currProjMedia.length,
        )
      ],
    );
  }

  mediaIsVideo(url: string): boolean {
    return url.toLowerCase().endsWith(".mp4");
  }

  currentMediaImage(): string {
    return "ProjectMedia/" + this.currMedia?.url;
  }

  currentMediaDescription(): string {
    return this.currMedia?.caption;
  }

  currentMediaThumbnail(): string {
    if (this.mediaIsVideo(this.currMedia.url)) {
      return "ProjectMedia/" + this.currMedia?.thumbnail;
    }
    return "";
  }

  //Claude
  wrapNumber(value: number, max: number): number {
    return ((value % max) + max) % max;
  }

  createKeywords(keywords: string[]): string {
    let s: string = "";

    for (let i = 0; i < keywords.length; i++) {
      s += keywords[i];
      if (i < keywords.length - 1) {
        s += ", ";
      }
    }
    return s;
  }

   createDate(s?: string, e?: string): string {
    if (!s || s == "") {
      return "";
    }
    let out: string = "";
    let start: Date = new Date(s);
    const year = start.getFullYear().toString();
    const month = (start.getMonth() + 1).toString().padStart(2, "0").toString();

    out = "| " + month + "/" + year;
    if (e != null && e != undefined) {
      let end: Date = new Date(e); // ✅ Create end Date object
      const endYear = end.getFullYear().toString(); // ✅ Use end date
      const endMonth = (end.getMonth() + 1)
        .toString()
        .padStart(2, "0")
        .toString(); // ✅ Use end date
      if (endYear == year && endMonth == month) {
        return out;
      }

      out += " - " + endMonth + "/" + endYear;
    } else {
      out += " - present";
    }

    return out;
  }

  fixHtml(s: string | Promise<string>): string {
    if (s instanceof Promise) {
      s.then((value) => {
        return this.fixHtml(value);
      });
      return "";
    }

    s = s.replace("<p>", "");
    s = s.replace("</p>", "");
    s = s.replace("<a href", '<a target="_blank" href');

    return s;
  }

  parseMarkdown(s: string) {
    if (s.includes(" - ")) {
      return this.fixHtml(marked.parse(s));
    } else {
      return this.fixHtml(marked.parseInline(s));
    }
  }
}

@Component({
  selector: "app-footer",
  template: `
    <br />
    <br />
    <br />
    <br />
    <div class="footer no-print">
      <a href="#" style="text-decoration: none; color: white;"
        >Back to top ^^^</a
      >
    </div>
  `,
})
export class Footer {}

@Component({
  selector: "app-print-button",
  template: `
    <div class="fab-container">
      <button class="fab" (click)="downloadResume()">
        <i class="bi bi-download"></i>
      </button>
      <button class="fab" (click)="printPage()">
        <i class="bi bi-printer"></i>
      </button>
    </div>
  `,
})
export class PrintButton {
  service: DataService;

  constructor(
    private titleService: Title,
    private dataService: DataService,
  ) {
    this.service = dataService;
  }

  resumeName(): string {
    const now = new Date();

    // Format date as YYYY-MM-DD
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");

    return `CaspianTylerResume_${this.service.currentResume}_${year}-${month}-${day}.pdf`;
  }
  async downloadResume2() {
    const doc = new jsPDF();
    const element = document.getElementById("app-pdf-content");

    if (!element) {
      console.error("Resume element not found");
      return;
    }

    await doc.html(element, {
      callback: function (doc) {
        doc.save("Resume/resume.pdf");
      },
      x: 10,
      y: 10,
      width: 190, // PDF width in mm (A4 is 210mm wide, with margins)
      windowWidth: 800, // Width of the HTML element
    });
  }

  downloadResume() {
    const link = document.createElement("a");
    link.setAttribute("target", "_blank");
    link.setAttribute("href", this.service.getCurrentResumePath());
    link.setAttribute("download", this.resumeName());
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  printPage() {
    let prevName = this.titleService.getTitle();
    this.titleService.setTitle(this.resumeName());
    window.print();
    this.titleService.setTitle(prevName);
  }
}

@Component({
  selector: "app-pdf-content",
  imports: [
    ProjectsNavBar,
    AboutMe,
    Employment,
    Projects,
  ],
  template: `
    <div id="app-pdf-document" class="pdf-content">
      <proj-nav-bar />
      <div class="centerOnPage">
        <app-about-me />
        <employment />
        <app-projects />
      </div>
    </div>
  `,
})
export class PDFDocument {}

@Component({
  selector: "app-root",
  imports: [
    Header,
    ProjectsNavBar,
    AboutMe,
    Employment,
    Projects,
    PrintButton,
    Footer,
    PDFDocument,
  ],
  template: `
    <div id="app-root">
      <app-header />
      <proj-nav-bar />
      <div class="centerOnPage">
        <app-about-me />
        <employment />
        <app-projects />
      </div>
      <app-print-button class="no-print" />
      <app-footer class="no-print"></app-footer>
      <app-pdf-content />
    </div>
  `,
})
export class Page {}

@Injectable({
  providedIn: "root",
})
export class DataService {
  private resumeDataSubject = new BehaviorSubject<any>(null);
  public resumeData$ = this.resumeDataSubject.asObservable();

  public resumedata: any;

  currentResume: ResumeType = ResumeType.GameDesigner;

  async initialize() {
    var data = await fetch(this.getResumeJsonPath(this.currentResume));
    if (!data.ok) {
      console.error(
        `Failed to load: ${data.statusText}. Trying default resume.`,
      );
      data = await fetch("./Resume/GameDesigner.json");
      if (!data.ok) {
        console.error(
          `Failed to load default resume: ${data.statusText}. Cannot initialize EventService.`,
        );
        return;
      }
    }
    const json = await data.json();
    this.resumedata = json;
    this.resumeDataSubject.next(json);
  }

  public getResumeJsonPath(resumeType: ResumeType): string {
    switch (resumeType) {
      case ResumeType.GameDesigner:
        return "./Resume/GameDesigner.json";
      case ResumeType.GameDeveloper:
        return "./Resume/GameDeveloper.json";
      case ResumeType.SoftwareEngineer:
        return "./Resume/SoftwareEngineer.json";
    }
    return "./Resume/GameDesigner.json";
  }

  public getCurrentResumePath(): string {
    return (
      this.getResumeJsonPath(this.currentResume).split(".json")[0] + ".pdf"
    );
  }

  public switchResume(resumeType: ResumeType) {
    this.currentResume = resumeType;
    this.initialize();
  }
}

bootstrapApplication(Page, appConfig);
