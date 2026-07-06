import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';

type Agrupacion = 'estado' | 'mes' | 'rol';
interface Barra { etiqueta: string; valor: number; }

@Component({
  selector: 'app-grafico-usuarios',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grafico">
      <div class="grafico__header">
        <div>
          <h2>Usuarios registrados</h2>
          <p class="sub">Total: <b>{{ usuarios().length }}</b> usuario(s)</p>
        </div>
        <div class="selector">
          <label>Agrupar por:</label>
          <select [value]="agrupacion()" (change)="cambiar($event)">
            <option value="estado">Estado</option>
            <option value="mes">Mes de registro</option>
            <option value="rol">Rol</option>
          </select>
        </div>
      </div>

      <div class="card">
        <p *ngIf="usuarios().length === 0" class="vacio">
          No hay usuarios registrados todavía. Registra usuarios para ver el gráfico.
        </p>

        <!-- Gráfico de barras en SVG -->
        <svg *ngIf="barras().length > 0" [attr.viewBox]="'0 0 ' + ancho + ' ' + alto"
             class="svg" preserveAspectRatio="xMidYMid meet">
          <!-- Eje Y (líneas guía) -->
          <g *ngFor="let t of ticks()">
            <line [attr.x1]="margenIzq" [attr.y1]="yDe(t)"
                  [attr.x2]="ancho - margenDer" [attr.y2]="yDe(t)"
                  stroke="#e6ddf3" stroke-width="1" />
            <text [attr.x]="margenIzq - 8" [attr.y]="yDe(t) + 4"
                  text-anchor="end" class="tick">{{ t }}</text>
          </g>

          <!-- Barras -->
          <g *ngFor="let b of barras(); let i = index">
            <rect [attr.x]="xDe(i)" [attr.y]="yDe(b.valor)"
                  [attr.width]="anchoBarra" [attr.height]="altoBarra(b.valor)"
                  rx="6" class="barra">
              <title>{{ b.etiqueta }}: {{ b.valor }}</title>
            </rect>
            <!-- Valor encima -->
            <text [attr.x]="xDe(i) + anchoBarra / 2" [attr.y]="yDe(b.valor) - 6"
                  text-anchor="middle" class="valor">{{ b.valor }}</text>
            <!-- Etiqueta debajo -->
            <text [attr.x]="xDe(i) + anchoBarra / 2" [attr.y]="alto - margenAbajo + 18"
                  text-anchor="middle" class="etiqueta">{{ b.etiqueta }}</text>
          </g>

          <!-- Eje X -->
          <line [attr.x1]="margenIzq" [attr.y1]="alto - margenAbajo"
                [attr.x2]="ancho - margenDer" [attr.y2]="alto - margenAbajo"
                stroke="#b29ad6" stroke-width="1.5" />
        </svg>
      </div>
    </div>
  `,
  styles: [`
    .grafico { padding: 24px; }
    .grafico__header { display:flex; justify-content:space-between; align-items:flex-end;
      flex-wrap:wrap; gap:16px; margin-bottom:20px; }
    h2 { font-family:var(--font-display); color:var(--plum-700); }
    .sub { color:var(--muted); font-size:0.9rem; margin-top:4px; }
    .selector { display:flex; align-items:center; gap:10px; }
    .selector label { font-size:0.85rem; font-weight:600; color:var(--muted); }
    .selector select { padding:9px 14px; border:1px solid var(--lilac-200); border-radius:10px;
      font-family:var(--font-body); font-size:0.9rem; outline:none; background:var(--white); cursor:pointer; }
    .selector select:focus { border-color:var(--plum-500); }
    .card { background:var(--white); border:1px solid var(--lilac-200); border-radius:16px;
      padding:24px; box-shadow:var(--shadow-soft); }
    .vacio { color:var(--muted); font-style:italic; text-align:center; padding:30px 0; }
    .svg { width:100%; height:auto; }
    .barra { fill:var(--plum-500); transition:fill 0.2s; }
    .barra:hover { fill:var(--plum-700); }
    .valor { fill:var(--plum-800); font-size:13px; font-weight:600; font-family:var(--font-body); }
    .etiqueta { fill:var(--muted); font-size:12px; font-family:var(--font-body); }
    .tick { fill:#a99cc0; font-size:11px; font-family:var(--font-body); }
  `]
})
export class GraficoUsuariosComponent implements OnInit {
  private usuarioService = inject(UsuarioService);

  usuarios = signal<any[]>([]);
  agrupacion = signal<Agrupacion>('estado');

  // Dimensiones del SVG
  ancho = 640;
  alto = 340;
  margenIzq = 44;
  margenDer = 20;
  margenArriba = 24;
  margenAbajo = 46;

  private meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  private roles: Record<number, string> = { 1: 'Admin', 2: 'Usuario', 3: 'Personal' };

  ngOnInit() {
    this.usuarioService.listar().subscribe({
      next: (d) => this.usuarios.set(d ?? []),
      error: () => this.usuarios.set([]),
    });
  }

  cambiar(e: Event) {
    this.agrupacion.set((e.target as HTMLSelectElement).value as Agrupacion);
  }

  // Agrupa los usuarios según la opción elegida
  barras = computed<Barra[]>(() => {
    const us = this.usuarios();
    const grupos = new Map<string, number>();

    for (const u of us) {
      let clave: string;
      switch (this.agrupacion()) {
        case 'estado':
          clave = u.estado ? String(u.estado) : 'Sin estado';
          break;
        case 'rol':
          clave = this.roles[u.idRol] ?? ('Rol ' + (u.idRol ?? '?'));
          break;
        case 'mes':
        default:
          if (u.fechaRegistro) {
            const f = new Date(u.fechaRegistro);
            clave = this.meses[f.getMonth()] + ' ' + f.getFullYear();
          } else {
            clave = 'Sin fecha';
          }
          break;
      }
      grupos.set(clave, (grupos.get(clave) ?? 0) + 1);
    }

    return Array.from(grupos.entries())
      .map(([etiqueta, valor]) => ({ etiqueta, valor }))
      .sort((a, b) => b.valor - a.valor);
  });

  private maxValor = computed(() => Math.max(1, ...this.barras().map((b) => b.valor)));

  // Ticks del eje Y (0 .. max)
  ticks = computed<number[]>(() => {
    const max = this.maxValor();
    const paso = Math.max(1, Math.ceil(max / 4));
    const arr: number[] = [];
    for (let v = 0; v <= max; v += paso) arr.push(v);
    if (arr[arr.length - 1] !== max) arr.push(max);
    return arr;
  });

  private get areaAlto() { return this.alto - this.margenArriba - this.margenAbajo; }
  private get areaAncho() { return this.ancho - this.margenIzq - this.margenDer; }

  get anchoBarra() {
    const n = this.barras().length || 1;
    return Math.min(80, (this.areaAncho / n) * 0.6);
  }

  xDe(i: number): number {
    const n = this.barras().length || 1;
    const paso = this.areaAncho / n;
    return this.margenIzq + i * paso + (paso - this.anchoBarra) / 2;
  }

  yDe(valor: number): number {
    return this.margenArriba + this.areaAlto * (1 - valor / this.maxValor());
  }

  altoBarra(valor: number): number {
    return this.areaAlto * (valor / this.maxValor());
  }
}
