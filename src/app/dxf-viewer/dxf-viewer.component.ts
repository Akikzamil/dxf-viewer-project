import { Component, ElementRef, ViewChild, AfterViewInit, Renderer2 } from '@angular/core';
import * as THREE from 'three';
import { DxfParser } from 'dxf-parser';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

import {DxfViewer,DxfViewerLoadParams} from 'dxf-viewer'

@Component({
  selector: 'app-dxf-viewer',
  templateUrl: './dxf-viewer.component.html',
  styleUrls: ['./dxf-viewer.component.css']
})
export class DxfViewerComponent implements AfterViewInit {
  @ViewChild('viewerContainer', { static: true }) viewerContainer!: ElementRef<HTMLDivElement>;
  viewer!: DxfViewer;
  dxfUrl:any;
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  selectedObj: any = null;
  markerDiv!: HTMLElement;

  constructor(private renderer2: Renderer2){}

  ngAfterViewInit() {
    // Create viewer instance
    this.viewer = new DxfViewer(this.viewerContainer.nativeElement, {
      autoResize:true,
      blackWhiteInversion: true,

      colorCorrection: true,
        sceneOptions: {
            wireframeMesh: true,

            textOptions: {

            },
        },
        
    });

    // create tooltip div (balloon marker)
    this.markerDiv = this.renderer2.createElement('div');
    this.markerDiv.style.position = 'absolute';
    this.markerDiv.style.padding = '5px 8px';
    this.markerDiv.style.borderRadius = '8px';
    this.markerDiv.style.background = 'rgba(255, 255, 255, 0.9)';
    this.markerDiv.style.color = '#000';
    this.markerDiv.style.border = '1px solid #333';
    this.markerDiv.style.pointerEvents = 'none';
    this.markerDiv.style.display = 'none';
    this.viewerContainer.nativeElement.style.position = 'relative';
    this.viewerContainer.nativeElement.appendChild(this.markerDiv);


    this.viewerContainer.nativeElement.addEventListener('click', (event) => this.onClick(event));

    // this.viewer.GetRenderer()!.setClearColor(0xffffff, 1); 
    // const scene = this.viewer.GetScene()
    // if(scene) {
    //    scene.traverse((obj: any) => {
    //     if (obj.material && obj.material.color) {
    //       obj.material.color.set(0x000000); // set color to black
    //     }
    //   });
    // }

    // this.viewer.GetRenderer().set

  }

  onClick(event: MouseEvent) {
   
  }

  async onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

     if (this.dxfUrl) {
                URL.revokeObjectURL(this.dxfUrl)
        }

    this.dxfUrl = URL.createObjectURL(file);

    // const test = await file.text();

    // const parser = new DxfParser().parse(test)

    // console.log(parser);
    


    
    (this.viewer as any|DxfViewerLoadParams).Load({url:this.dxfUrl, fonts: [
    "assets/fonts/Roboto-LightItalic.ttf",
  ]})

  console.log(this.viewer)
  }
}
