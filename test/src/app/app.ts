import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Carousel } from "./carousel/carousel";
import { Accordian } from "./accordian/accordian";
import { Cards } from "./cards/cards";
import { Home } from "./home/home";
import { District } from './district/district';
import { Contactus } from "./contactus/contactus";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('aslah');
}
