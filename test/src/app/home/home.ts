import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Cards } from "../cards/cards";

@Component({
  selector: 'app-home',
  imports: [Carousel],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
