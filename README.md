# Drivers

Test task, drivers list for HR.

## how to run

Node 22.

```
npm install
npm run dev -w api
```

api runs on localhost:3001.

## API

```
GET /api/drivers?search=&status=&sort=&order=
GET /api/drivers/:id
```

`search` works for name and phone. For phone it checks only numbers, so `2502749` also finds `(250) 274-9779`. `sort` can be any field from the json, or `name` (last name, then first name).

If status, sort or order is wrong, api returns 400. I think error is better than showing wrong data.

All requests wait 800ms, like the task says.

## Data

I don't delete any driver. If HR can't see a bad record, they can't fix it. So api fixes small mistakes, and for other problems it adds `issues` to the driver. ui will show them.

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
