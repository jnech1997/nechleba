import {
  AfterViewInit,
  Component,
  ChangeDetectorRef,
  OnInit,
} from "@angular/core";

@Component({
  selector: "app-projects",
  templateUrl: "./projects.component.html",
  styleUrls: ["./projects.component.scss"],
  standalone: false,
})
export class ProjectsComponent implements AfterViewInit, OnInit {
  public loading = false;

  public projects: any[] = [
    {
      href: "https://github.com/jnech1997/moodboard-backend",
      pathImg: "../assets/images/moodboard.png",
      description: "GPT Moodboard Generator",
    },
    {
      href: "https://github.com/jnech1997/glose",
      pathImg: "../assets/images/glose.png",
      description: "Glose French Assistant",
    },
    {
      href: "https://trattoriapelliccia.it",
      pathImg: "../assets/images/angular.png",
      description: "Trattoria Pelliccia",
    },
    {
      href: "https://github.com/jnech1997/superfan",
      pathImg: "../assets/images/superfan.png",
      description: "Superfan Sports App",
    },
    {
      href: "https://jnech1997.github.io/tarot/",
      pathImg: "../assets/images/tarot.png",
      description: "Tarot Reader",
    },
    {
      routerLink: "./sandbox/pokemonteam/new",
      pathImg: "../assets/images/nodeJS.png",
      description: "Pokemon Team Builder",
    },
    {
      routerLink: "./mandelbrot",
      pathImg: "../assets/images/javascript.png",
      description: "Mandelbrot Set",
    },
    {
      href: "https://github.com/jnech1997/spotify-sorter",
      pathImg: "../assets/images/spotify-sorter.png",
      description: "Spotify Playlist Sorter",
    },
    {
      href: "https://github.com/jnech1997/Othello",
      pathImg: "../assets/images/ocaml.jpg",
      description: "Othello in OCaml",
    },
    {
      href: "https://github.com/jnech1997/dailyword",
      pathImg: "../assets/images/dailyword.png",
      description: "Daily Word",
    },
    {
      href: "https://github.com/jnech1997/matrix",
      pathImg: "../assets/images/java.png",
      description: "Matrix Calculator",
    },
    {
      href: "https://jnech1997.github.io/projects/d3GraphVisualization/index.html",
      pathImg: "../assets/images/d3.png",
      description: "D3 Graph Visualization",
    },
    {
      href: "https://jnech1997.github.io/",
      pathImg: "../assets/images/previous-website.png",
      description: "Previous Website",
    },
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loading = true;
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.loading = false;
      this.cdr.detectChanges();
    });
  }
}
