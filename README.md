# My Awesome YouTube Channel

Welcome to my YouTube channel! 🎉 In this channel, I share exciting content related to web development. Whether you're interested in Angular, Javascript, or Productivity tips, you'll find something valuable here.
[YouTube Channel](http://youtube.com/@neweraofcoding)

## About Me

I'm Sam, and I'm passionate about product engineering and web development. I create videos that will help you learn web development.

## What You'll Find Here

- **[ Angular ]**: [Learn the fundamentals. I explained everything you need to get started with this JavaScript framework written in TypeScript. It is the web development framework for building the future. works at any scale. Loved by millions. Build for everyone.  open-source framework for building single-page client applications using HTML and TypeScript.]
- **[ Javascript ]**: [JavaScript is a powerful programming language that can add interactivity to a website. JavaScript is easy to learn. It's the foundation of frontend web development.]
- **[ Career Tips ]**: [self-assessment, goal setting, action planning, implementation, and refinement. By following these steps, you can develop a road map for achieving your career goals. Tips to improve your career development. Cultivating a beginner's mindset is a critical part of career growth. critical part of your professional growth.]
- **[ Common Errors ]**: [Mistakes to Avoid in Software Development Projects.]
- **[ Development Tools ]**: [Top Software Development Tools List.]
- **[ Typescript ]**: [TypeScript extends JavaScript by adding types to the language. TypeScript speeds up your development experience by catching errors. TypeScript can help enhance and improve your web development projects.]
- **[ Git & GitHub ]**: [GitHub is where over 100 million developers shape the future of software together. Contribute to the open-source community and manage Git repositories. This practical guide gets you to jump right into using GitHub, learning the basics of Git. Git and GitHub are two of the most essential tools in the world of software development.]
- **[ Video Conferencing Tool ]**: [Unlock the potential of video conferencing software development. Dive into our guide for insights on key features and cost factors.  If you're looking to integrate video communication into your app or planning to build a video streaming/conference app from scratch, create a fully customized audio & video conferencing app.]


### About the app
ngrx-state-management
├── README.md
├── angular.json
├── karma.conf.js
├── package-lock.json
├── package.json
├── src
│   ├── app
│   │   ├── api-call
│   │   │   ├── api-call.component.html
│   │   │   ├── api-call.component.scss
│   │   │   ├── api-call.component.spec.ts
│   │   │   ├── api-call.component.ts
│   │   │   ├── mock_api.service.ts
│   │   │   └── store
│   │   │       ├── action.ts
│   │   │       ├── effects.ts
│   │   │       ├── reducer.ts
│   │   │       └── selector.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.component.spec.ts
│   │   ├── app.component.ts
│   │   ├── app.module.ts
│   │   ├── basic
│   │   │   ├── basic.component.html
│   │   │   ├── basic.component.scss
│   │   │   ├── basic.component.spec.ts
│   │   │   ├── basic.component.ts
│   │   │   ├── counter.action.ts
│   │   │   └── counter.reducer.ts
│   │   ├── component-store-alternative
│   │   │   ├── people-table-store.ts
│   │   │   └── servicewithsubject
│   │   │       ├── servicewithsubject.component.css
│   │   │       ├── servicewithsubject.component.html
│   │   │       └── servicewithsubject.component.ts
│   │   ├── counter
│   │   │   ├── counter.action.ts
│   │   │   ├── counter.component.html
│   │   │   ├── counter.component.scss
│   │   │   ├── counter.component.spec.ts
│   │   │   ├── counter.component.ts
│   │   │   └── counter.reducer.ts
│   │   ├── customer
│   │   │   ├── customer
│   │   │   │   ├── customer.component.html
│   │   │   │   ├── customer.component.scss
│   │   │   │   ├── customer.component.spec.ts
│   │   │   │   └── customer.component.ts
│   │   │   ├── customer-add
│   │   │   │   ├── customer-add.component.css
│   │   │   │   ├── customer-add.component.html
│   │   │   │   ├── customer-add.component.spec.ts
│   │   │   │   └── customer-add.component.ts
│   │   │   ├── customer-view
│   │   │   │   ├── customer-view.component.css
│   │   │   │   ├── customer-view.component.html
│   │   │   │   ├── customer-view.component.spec.ts
│   │   │   │   └── customer-view.component.ts
│   │   │   ├── customer.module.ts
│   │   │   ├── models
│   │   │   │   ├── customer.spec.ts
│   │   │   │   └── customer.ts
│   │   │   └── store
│   │   │       ├── action
│   │   │       │   ├── customer.actions.spec.ts
│   │   │       │   └── customer.actions.ts
│   │   │       ├── reducer
│   │   │       │   ├── customer.reducer.spec.ts
│   │   │       │   └── customer.reducer.ts
│   │   │       └── selector
│   │   │           ├── customer.selectors.spec.ts
│   │   │           └── customer.selectors.ts
│   │   └── product
│   │       ├── Selector.ts
│   │       ├── action.ts
│   │       ├── home
│   │       │   ├── home.component.html
│   │       │   ├── home.component.scss
│   │       │   ├── home.component.spec.ts
│   │       │   └── home.component.ts
│   │       ├── models
│   │       │   ├── AppState.ts
│   │       │   └── FavoriteProduct.ts
│   │       ├── reducer.ts
│   │       ├── storage.service.spec.ts
│   │       └── storage.service.ts
│   ├── assets
│   │   └── Untitled Diagram.drawio
│   ├── environments
│   │   ├── environment.prod.ts
│   │   └── environment.ts
│   ├── favicon.ico
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   ├── styles.scss
│   └── test.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.spec.json
└── tslint.json

---

## 🏗️ Project Architecture & Breakdown

### 1. Components (9 Total)

| # | Component | Path | Standalone | Role & Responsibilities |
|---|---|---|---|---|
| 1 | **`AppComponent`** | `src/app/app.component.ts` | Yes | Root shell component (`<app-root>`). Reads `this.router.config` in `ngAfterViewInit()` to dynamically render navigation links for all routes alongside `<router-outlet>`. |
| 2 | **`ApiCallComponent`** | `src/app/api-call/api-call.component.ts` | Yes | Demonstrates NgRx with side effects (`@ngrx/effects`). Dispatches `ApiGetMockData`, `ApiGetMockDataWithError`, and `setJSONData`, and displays `data$` and `error$` from the `rootState` store slice. |
| 3 | **`BasicComponent`** | `src/app/basic/basic.component.ts` | Yes | Basic NgRx counter demo. Selects the `count` state slice and dispatches `increment`, `decrement`, and `reset` actions. |
| 4 | **`CounterComponent`** | `src/app/counter/counter.component.ts` | Yes | Counter feature component with its own counter actions and reducer, interacting with the `count` store slice. |
| 5 | **`HomeComponent`** | `src/app/product/home/home.component.ts` | Yes | Product favorites demo using Angular Material (`MatIcon`, `MatBadgeModule`). Dispatches `add` to add a product to the `favorite` state slice and displays the favorite count badge. |
| 6 | **`CustomerComponent`** | `src/app/customer/customer/customer.component.ts` | Yes | Container component for the Customer feature. Embeds `<app-customer-view>` and `<app-customer-add>`. |
| 7 | **`CustomerViewComponent`** | `src/app/customer/customer-view/customer-view.component.ts` | Yes | Child component of `CustomerComponent`. Selects the customer list via `selectCustomers` from the `customer` feature state and renders a numbered list. |
| 8 | **`CustomerAddComponent`** | `src/app/customer/customer-add/customer-add.component.ts` | Yes | Child component of `CustomerComponent`. Reads customer name input and dispatches the `addCustomer` action. |
| 9 | **`ServicewithsubjectComponent`** | `src/app/component-store-alternative/servicewithsubject/servicewithsubject.component.ts` | No | Skeleton component for demonstrating `@ngrx/component-store` with `UserTableStore`. |

### 2. Services & Injectable Stores (4 Total)

1. **`MockApiService`** (`src/app/api-call/mock_api.service.ts`) — `@Injectable({ providedIn: 'root' })`
   * Simulates async API calls using RxJS `of()` and `delay(1000)`: `getDataFromId(id)` returns mock data after 1 second, and `getApiError()` throws `'A random error'` after 1 second.
2. **`StorageService<T>`** (`src/app/product/storage.service.ts`) — `@Injectable({ providedIn: 'root' })`
   * Generic storage service injected into `HomeComponent`.
3. **`RootEffects`** (`src/app/api-call/store/effects.ts`) — `@Injectable()`
   * NgRx Effects class that listens for `ApiGetMockData` and `setJSONData` actions, executes HTTP requests using `HttpClient`, and dispatches result actions (`ApiSuccess`, `setJSONData`).
4. **`UserTableStore`** (`src/app/component-store-alternative/people-table-store.ts`)
   * Extends `ComponentStore<PeopleTableState>` from `@ngrx/component-store` to manage local `peopleList` state.

### 3. Routes (6 Configured Routes)

Defined in `src/app/app-routing.module.ts`:

| Route Path | Target Component | How It Is Used |
|---|---|---|
| `/ApiCallComponent` | `ApiCallComponent` | Routed directly via `<router-outlet>` |
| `/BasicComponent` | `BasicComponent` | Routed directly via `<router-outlet>` |
| `/HomeComponent` | `HomeComponent` | Routed directly via `<router-outlet>` |
| `/CustomerComponent` | `CustomerComponent` | Routed directly via `<router-outlet>` (renders `CustomerViewComponent` & `CustomerAddComponent` as child components) |
| `/ServicewithsubjectComponent` | `ServicewithsubjectComponent` | Routed directly via `<router-outlet>` |
| `/CounterComponent` | `CounterComponent` | Routed directly via `<router-outlet>` |

* **6 of 9 components** are routed directly.
* **1 component** (`AppComponent`) is the root bootstrap shell that dynamically renders links to all 6 routes.
* **2 components** (`CustomerViewComponent` and `CustomerAddComponent`) are used directly as child elements inside `CustomerComponent`.

### 4. Component, Store & Service Connections

```mermaid
flowchart TD
    main["main.ts<br/>bootstrapApplication(AppComponent)"] --> App["AppComponent"]
    
    subgraph Routing ["AppRoutingModule (6 Routes)"]
        R1["/ApiCallComponent"] --> ApiCall["ApiCallComponent"]
        R2["/BasicComponent"] --> Basic["BasicComponent"]
        R3["/CounterComponent"] --> Counter["CounterComponent"]
        R4["/HomeComponent"] --> Home["HomeComponent"]
        R5["/CustomerComponent"] --> Customer["CustomerComponent"]
        R6["/ServicewithsubjectComponent"] --> SWS["ServicewithsubjectComponent"]
    end

    App -. "RouterOutlet" .-> Routing

    Customer --> CustView["CustomerViewComponent"]
    Customer --> CustAdd["CustomerAddComponent"]

    ApiCall -- "rootState slice" --> Store[("NgRx Store")]
    Store -- "triggers" --> Effects["RootEffects"]
    Effects -- "HttpClient GET" --> JSONPlaceholder["jsonplaceholder.typicode.com"]
    Effects -. "injects" .-> MockApi["MockApiService"]

    Basic -- "count slice" --> Store
    Counter -- "count slice" --> Store
    Home -- "favorite slice" --> Store
    Home --> Storage["StorageService"]
    CustAdd -- "dispatches addCustomer" --> Store
    CustView -- "selects customer slice" --> Store
    SWS -. "ComponentStore" .-> CompStore["UserTableStore"]
```

### 5. APIs Used

All HTTP calls are handled in `src/app/api-call/store/effects.ts` via Angular's `HttpClient`:
1. **`GET https://jsonplaceholder.typicode.com/posts/1`** — Triggered by `ApiGetMockData` in `getMockDataEffect$`, returning a single mock post and dispatching `ApiSuccess`.
2. **`GET https://jsonplaceholder.typicode.com/posts`** — Triggered by `setJSONData` in `getUserProfile$`, returning a list of mock posts.
3. **In-Memory Mock API (`MockApiService`)** — Uses RxJS `of()` and `delay(1000)` to simulate 1-second responses (`getDataFromId`) and errors (`getApiError`).

### 6. Packages Used & Version Status

| Package | Version | Purpose | Latest Status |
|---|---|---|---|
| `@angular/core`, `@angular/common`, `@angular/router`, `@angular/forms`, `@angular/platform-browser`, `@angular/animations` | `~22.1.0` | Core Angular framework & platform packages | **Latest** (v22.1) |
| `@angular/material`, `@angular/cdk` | `^22.1.0` | Material Design UI components (`MatIcon`, `MatBadge`) | **Latest** (v22.1) |
| `@ngrx/store` | `^21.1.1` | Global Redux-style state management | Latest v21 release |
| `@ngrx/effects` | `^21.1.1` | Side-effect management for NgRx Store | Latest v21 release |
| `@ngrx/store-devtools` | `^21.1.1` | Redux DevTools integration for debugging state | Latest v21 release |
| `@ngrx/component-store` | `21.1.1` | Local reactive component state management | Latest v21 release |
| `rxjs` | `~7.8.2` | Reactive streams and operators | **Latest** (v7.8.2) |
| `zone.js` | `~0.16.2` | Angular change detection execution context | **Latest** (v0.16.2) |
| `tslib` | `^2.8.1` | TypeScript runtime library helpers | **Latest** (v2.8.1) |
| `typescript` (dev) | `~6.0.3` | TypeScript compiler | **Latest** (v6.0.3) |

---

## 🎤 Talk Title

**Mastering NgRx: Scalable State Management for Real-World Angular Applications**

---

## 📌 Abstract

State management becomes complex as Angular applications scale. In this session, we’ll explore how to effectively use NgRx to build predictable, maintainable, and scalable applications.

You’ll learn how to integrate APIs using NgRx Effects, implement full CRUD operations with proper state handling, structure feature stores correctly, and understand *why* NgRx is needed in large-scale applications. This session focuses on practical, real-world patterns — not just theory.

By the end, you’ll walk away with a clear mental model of how NgRx works and how to apply it confidently in production projects.

---

## 📖 Detailed Description

Managing application state is one of the biggest challenges in enterprise Angular applications. Without a structured approach, state quickly becomes inconsistent, hard to debug, and difficult to scale.

In this hands-on, demo-driven session, we will cover:

### 🔹 Why NgRx?

* When simple services aren’t enough
* Problems NgRx solves (predictability, traceability, scalability)
* Understanding the Redux pattern in Angular

### 🔹 Core Concepts

* Actions, Reducers, Selectors
* Creating and structuring the Store
* Feature-based state architecture
* Maintaining normalized and consistent state

### 🔹 Working with APIs

* Calling APIs using NgRx Effects
* Handling loading, success, and error states
* Managing side effects cleanly

### 🔹 CRUD with NgRx

* Creating, Reading, Updating, Deleting data
* Optimistic vs pessimistic updates
* Managing entity collections efficiently

### 🔹 Best Practices

* Feature store organization
* Folder structure for scalability
* Debugging with NgRx DevTools
* Avoiding common anti-patterns

This session is ideal for Angular developers who want to move from basic state handling to production-ready state architecture using NgRx.

### Packages used

### Repos url
- [ngrx-state-management](https://github.com/angulardevelopment/ngrx-state-management.git)
- [movie](https://github.com/angulardevelopment/movie.git)
- [todo app](https://github.com/angulardevelopment/todo-crud-app.git)

## Subscribe and Stay Updated!

Don't miss out on new videos! Subscribe to my channel and hit the notification bell 🔔 to receive updates whenever I upload fresh content. Let's learn, laugh, and explore together!

[!Subscribe to My Channel](http://youtube.com/@neweraofcoding)

## Connect with Me

- **YouTube**: [YouTube Channel Link](http://youtube.com/@neweraofcoding)
- **Facebook**: [Facebook Page Link](https://www.facebook.com/learnangular2plus/)
- **Instagram**: [Instagram Page Link](https://www.instagram.com/angular_development/)

Feel free to reach out, comment on videos, and share your thoughts. I appreciate your support! 🙌

## License

This project is licensed under the MIT License.

---

If you have any questions or need further assistance, feel free to ask! 🚀

##  Steps to contribute and generate PR(pull request)

 ###  clone the repository
clone the forked repository to your system. Go to your GitHub account, open the forked repository, click on the code button and then clone the repository.
If you want to use the terminal, use the following commands after you fork the repository, open the terminal type the given command
```
git clone repo url
```
### create a branch
 create a branch on your local repository to solve a problem.

Terminal commands
```
git checkout -b your_new_branch_name
```   
###   add & commit
add your changes(folder) to that branch.
Make necessary changes and commit those changes. Terminal commands
```
git add .
git commit -m "your-commit-message"
```
### push changes to github
finally, push your local repository to the remote repository compare & submit a pull request

terminal commands
```
git push origin 
```
Go to your repository on GitHub, you'll see a compare & pull request button. Click on that button.

Now submit the pull request.
   
For quick approval of the pull request, reach out to me on the mentioned social media channels.
```bash



 _____ _                 _     __   __            
|_   _| |               | |    \ \ / /            
  | | | |__   __ _ _ __ | | __  \ V /___  _   _   
  | | | '_ \ / _` | '_ \| |/ /   \ // _ \| | | |  
  | | | | | | (_| | | | |   <    | | (_) | |_| |  
  \_/ |_| |_|\__,_|_| |_|_|\_\   \_/\___/ \__,_|  
                                                  
                                                  
______                                            
|  ___|                                           
| |_ ___  _ __                                    
|  _/ _ \| '__|                                   
| || (_) | |                                      
\_| \___/|_|                                      
                                                  
                                                  
______      _               _   _               _ 
| ___ \    (_)             | | | |             | |
| |_/ / ___ _ _ __   __ _  | |_| | ___ _ __ ___| |
| ___ \/ _ \ | '_ \ / _` | |  _  |/ _ \ '__/ _ \ |
| |_/ /  __/ | | | | (_| | | | | |  __/ | |  __/_|
\____/ \___|_|_| |_|\__, | \_| |_/\___|_|  \___(_)
                     __/ |                        
                    |___/                         

 


```
---------
```javascript

if (youEnjoyed) {
 //  (star ⭐ & fork 🍽️) this repository.
 // - Fork this repository by clicking on the fork button at the top of this page. This will create a copy of this repository in your account.
    starThisRepository();
}

```
---------
happy coding fellas!!💕✨
-----------
 


