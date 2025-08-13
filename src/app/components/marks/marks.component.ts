import { Component, inject, Input } from '@angular/core';
import { GameComponent } from '../game/game.component';
import { ColorsComponent } from '../colors/colors.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-marks',
  standalone: true,
  imports: [GameComponent, ColorsComponent, CommonModule, FormsModule],
  templateUrl: './marks.component.html',
  styleUrl: './marks.component.css'
})

export class MarksComponent {
  gameObj: GameComponent = inject(GameComponent);
  bool: number = 0
  pgiah: number = 0

  getData() {
    this.bool = this.gameObj.bool
    this.pgiah = this.gameObj.pgiah
  }

  j: number = -1
  @Input()
  bacheck: number = 0
  arrMarks: any[][] = [[0, 0, 0, 0,], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]
  arrColorMarks: any[] = ['gray', 'red', 'green']

  full() {
    for (let i = 0; i < this.pgiah; i++)
      this.arrMarks[this.j][i] = 1
    for (let i = this.pgiah; i < this.bool+this.pgiah; i++)
      this.arrMarks[this.j][i] = 2
    this.j++

  }

  ngOnChanges() {
    this.getData()

    this.full()

  }

  ngOnInit() {
    this.getData()
  }
}
