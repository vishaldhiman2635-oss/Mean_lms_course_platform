import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="max-width:860px;margin:2rem auto;font-family:system-ui,sans-serif">
      <h1>LearnSphere Course Platform</h1>
      <div *ngFor="let c of courses" style="border:1px solid #cbd5e1;padding:14px;border-radius:8px;margin-bottom:12px">
        <h3>{{ c.title }} — <small>{{ c.instructor }}</small></h3>
        <p>Lessons: {{ c.lessons?.length || 0 }} | Quiz Questions: {{ c.quiz?.length || 0 }}</p>
        <button (click)="selected = c">Open Course</button>
      </div>
      <section *ngIf="selected" style="background:#f8fafc;padding:16px;border-radius:8px">
        <h2>{{ selected.title }}</h2>
        <ol><li *ngFor="let l of selected.lessons">{{ l.title }} ({{ l.durationMin }} min)</li></ol>
      </section>
    </div>
  `,
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  courses: any[] = [];
  selected: any = null;
  ngOnInit() {
    this.http.get<any[]>("http://localhost:5012/api/courses").subscribe((d) => (this.courses = d));
  }
}
