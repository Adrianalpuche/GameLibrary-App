import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, input, output, signal } from '@angular/core';
import { ServiceGameService } from '../../../../services/videogames.service';

@Component({
  selector: 'app-modal-game',
  imports: [
    CommonModule,
  ],
  templateUrl: './modal-game.component.html',
})
export class ModalGameComponent {

  gameDescription = inject(ServiceGameService)
  close = output<void>();

  closeModal() {
    this.close.emit();
  }


 }
