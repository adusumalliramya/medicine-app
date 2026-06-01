import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Medicine } from './medicine/medicine';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@NgModule({

  declarations: [
    App,
    Medicine
  ],

  imports: [
    BrowserModule,
    HttpClient,
    HttpClientModule,
    FormsModule,
    CommonModule,
    AppRoutingModule
  ],

  providers: [],

  bootstrap: [App]

})

export class AppModule {}