import { Component } from '@angular/core';
import { Accordion } from '../accordion/accordion';
import { Carousel } from '../carousel/carousel';

@Component({
  imports: [Accordion, Carousel],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
