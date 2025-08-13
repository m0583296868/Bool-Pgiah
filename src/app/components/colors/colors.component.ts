import { Component, inject, Output, EventEmitter, Input } from '@angular/core';
import { GameComponent } from '../game/game.component';

@Component({
  selector: 'app-colors',
  standalone: true,
  imports: [],
  templateUrl: './colors.component.html',
  styleUrl: './colors.component.css'
})
export class ColorsComponent {
  gameObj: GameComponent = inject(GameComponent);

  arrColorUser: Number[] = []

  pushArr(id: Number) {
    for (let i = 0; i < this.arrColorUser.length; i++)
      if (this.arrColorUser[i] == id) {
        alert("לא ניתן להכניס צבע פעמיים")
        return
      }
    this.gameObj.setNowColor(id)
    console.log(this.arrColorUser)
    if (this.arrColorUser.length != 4) this.arrColorUser.push(id)
    if (this.arrColorUser.length == 4) {
      this.gameObj.check(this.arrColorUser)
      this.arrColorUser = []

      return
    }
  }

}


