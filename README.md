# Drivers

Test task, drivers list for HR.

## how to run

Node 22.

```
npm install
npm run dev
```

This starts both apps. web is on localhost:5173, api on localhost:3001. web sends `/api` requests to the api through the Vite proxy.

## API

```
GET /api/drivers?search=&status=&sort=&order=
GET /api/drivers/:id
```

`search` works for name and phone. For phone it checks only numbers, so `2502749` also finds `(250) 274-9779`. `sort` can be any field from the json, or `name` (last name, then first name).

If status, sort or order is wrong, api returns 400. I think error is better than showing wrong data.

All requests wait 800ms, like the task says.

## Data

I don't delete any driver. If HR can't see a bad record, they can't fix it. So api fixes small mistakes, and for other problems it adds `issues` to the driver. In the table these rows have a warning icon, and the details drawer lists the issues.

fixed:
- `ACTIVE` -> `active`
- `18/04/2024` -> `2024-04-18` (18 can't be a month)
- truck `N/A` -> empty
- extra spaces in names

not fixed, only marked as issue:
- empty name, phone, email, state or hire date
- phone `+1 555 0147`, too short
- hire date in 2031
- -3 years of experience
- CDL expired, but driver is not terminated
- same truck on 2 or more drivers (not terminated)
- active driver with no truck
- status `on_leave`. Statuses are active, onboarding and terminated, on_leave isn't one of them. But I think it's a real status, so I didn't change it. You can see it in "all".

6 pairs of drivers have same name, but phone, email and state are different. So I think they are different people.

Empty values are always at the bottom when sorting.

## Web

React 19, Vite, Tailwind, TanStack Query.

- Search, status and sort are kept in the URL, the open driver too (`?driver=drv_0012`). So you can reload the page or send the link to someone and see the same thing.
- Search waits 300ms after you stop typing, so it doesn't send a request for every letter.
- When a filter changes, old rows stay on the screen (faded) until new ones come. With the 800ms delay, a loader on every click would be annoying.
- Click on a row opens a drawer with all fields and issues. It loads the driver from `/api/drivers/:id`, so a `?driver=` link works after reload too, even if the driver isn't in the current list. Esc closes it.
- The layout is like an internal admin I worked on before: dark sidebar, status tabs, table. No UI library, only Tailwind.
- The `Driver` type is in `packages/types`, api and web both use it. It's only a `.d.ts` file, so there is nothing to build.

## how long it took

About 5 hours.

## what I'd do next

- tests for the api (search, sort, cleanup) and a few for the ui
- pagination or a virtual list, if there are thousands of drivers
- edit a driver in the drawer, so HR can fix the issues right there
- focus trap and close animation for the drawer
- an "on leave" tab, if HR says it's a real status
