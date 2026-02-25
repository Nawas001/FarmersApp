import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-community-forum',
  templateUrl: './community-forum.component.html',
  styleUrls: ['./community-forum.component.css']
})
export class CommunityForumComponent implements OnInit {

  posts = [
    { author: 'Ramesh Farmer', date: '2 hours ago', content: 'Anyone knows the current market price for Onion in Nashik mandi?' },
    { author: 'Suresh Kumar', date: '5 hours ago', content: 'Can I use organic manure for cotton crops? Any suggestions?' },
    { author: 'Abdul', date: '1 day ago', content: 'Looking for a tractor on rent near Madurai district.' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  addPost() {
    alert('Feature under development!');
  }

}
