import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameComponent } from '../game/game.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [FormsModule, CommonModule, GameComponent],
  templateUrl: './board.component.html',
  styleUrl: './board.component.css'
})
export class BoardComponent {
  @Input()
  nowColorFromP: Number = 0
  i: any = 0
  j: any = 0
  @Input()
  np: number = 0
  gameObj: GameComponent = inject(GameComponent);
  arrBoard: any[][] = [[0, 0, 0, 0,], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]
  arrBoardColor: string[] = ['gray', 'red', 'orange', 'yellow', 'greenyellow', 'green', 'blue', 'purple']
  f: boolean = false

  pushArrBoard() {
    this.arrBoard[this.j][this.i] = this.nowColorFromP
    this.i += 1
    if (this.i % 4 == 0) {
      this.j += 1
      this.i = 0

    }
    if (this.arrBoard[7][3] != 0) {
      alert("בשביל משחק חדש ניתן לרענן את הדף")
      this.gameObj.arrColor = []

      return
    }
    if (this.gameObj.flagWin == true) {
      this.gameObj.flagWin = false
      return
    }

  }
  ngOnChanges() {
    this.pushArrBoard()

  }
  ngOnInit() {
    this.i = 0
  }

}
