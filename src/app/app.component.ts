import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  userSelectedIndex: number | undefined;
  users = [
  { 
    name: "Ana Paula Ferreira", 
    age: 28, 
    pic: "https://randomuser.me/api/portraits/women/68.jpg" 
  },
  { 
    name: "Carlos Henrique Souza", 
    age: 34, 
    pic: "https://randomuser.me/api/portraits/men/75.jpg" 
  },
  { 
    name: "Mariana Oliveira Santos", 
    age: 22, 
    pic: "https://randomuser.me/api/portraits/women/12.jpg" 
  },
  { 
    name: "Ricardo Gomes Andrade", 
    age: 45, 
    pic: "https://randomuser.me/api/portraits/men/44.jpg" 
  },
  { 
    name: "Beatriz Costa Almeida", 
    age: 19, 
    pic: "https://randomuser.me/api/portraits/women/55.jpg" 
  },
  { 
    name: "João Victor Rodrigues", 
    age: 31, 
    pic: "https://randomuser.me/api/portraits/men/32.jpg" 
  },
  { 
    name: "Luciana Moreira Lopes", 
    age: 27, 
    pic: "https://randomuser.me/api/portraits/women/47.jpg" 
  },
  { 
    name: "Felipe Augusto Martins", 
    age: 38, 
    pic: "https://randomuser.me/api/portraits/men/28.jpg" 
  },
  { 
    name: "Patrícia Mendes Carvalho", 
    age: 24, 
    pic: "https://randomuser.me/api/portraits/women/21.jpg" 
  },
  { 
    name: "Gustavo Henrique Barros", 
    age: 49, 
    pic: "https://randomuser.me/api/portraits/men/52.jpg" 
  }
];

selectUser(index: number) {
  this.userSelectedIndex = index;
}

}
