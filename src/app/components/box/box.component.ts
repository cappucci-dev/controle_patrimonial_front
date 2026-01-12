import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-box',
  templateUrl: './box.component.html',
  styleUrls: ['./box.component.scss']
})
export class BoxComponent implements OnInit {

  constructor() { }

  @Input() titulo:string = "";
  @Input() textButton:string = "";
  @Input() salvarVisible:boolean = false;

  @Output() buttonClicked = new EventEmitter<void>()

  onButtonClick() {
    this.buttonClicked.emit();
  }

  ngOnInit() {
  }

}
