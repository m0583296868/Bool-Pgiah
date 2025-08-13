import { Component, inject } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { ColorsComponent } from '../colors/colors.component';
import { MarksComponent } from '../marks/marks.component';
import { BoardComponent } from '../board/board.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [ColorsComponent, MarksComponent, BoardComponent, CommonModule, FormsModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  flagWin: boolean = false
  arrColor: Number[] = []
  bool: number = 0
  pgiah: number = 0
  arrFlag: Boolean[] = [false, false, false, false, false, false, false, false]
  r: any = 0
  n: number = 0
  bachecket: number = 0

  ngOnInit() {
    this.random()
  }

  random() {
    while (this.arrColor.length < 4) {
      this.r = Math.floor(Math.random() * 7) + 1
      if (this.arrFlag[this.r] == false) {
        this.arrFlag[this.r] = true
        this.arrColor.push(this.r)
      }
    }
    console.log(this.arrColor)
  }
  nowColor: Number = 0
  setNowColor(id: Number) {
    this.n += 1
    this.nowColor = id
  }
  check(arrColorUser: Number[]) {
    this.bachecket++

    var arrColor1: Number[] = [...this.arrColor]
    this.bool = 0
    this.pgiah = 0

    for (var i = 0; i < 4; i++) {
      let b = arrColorUser[i]
      for (var j = 0; j < 4; j++) {
        if (arrColor1[j] == b) {
          arrColor1[j] = 0
          if (j == i) this.bool += 1
          else this.pgiah += 1
        }

      }
    }


    if (this.bool == 4) {
      alert("ניצחת!!! למשחק חדש רענן את הדף")

      this.flagWin = true
    }



  }

}
