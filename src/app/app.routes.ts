import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';

export const routes: Routes = [
  {
    path: 'tasks',
    loadChildren: () =>
      loadRemoteModule('mfeTasks', './Module')
        .then(m => m.TasksModule)
  },
  {
    path: 'users',
    loadChildren: () =>
      loadRemoteModule('mfeUsers', './Module')
        .then(m => m.UsersModule)
  }
];
