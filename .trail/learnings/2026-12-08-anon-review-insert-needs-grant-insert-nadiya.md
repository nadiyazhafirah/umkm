---
title: Anon review insert needs GRANT + INSERT policy and no .select()
author: Nadiya
date: 2026-12-08
branch: main
cost: { minutes: 1, tokens: 1611 }
id: l-5022fb20
scope: repo
status: active
src: agent
---

## Decided
Customer reviews need GRANT INSERT on public.testimonials for anon, because schema.sql only granted SELECT and every submission failed with 42501 "permission denied for table testimonials". The RLS insert policy only accepts is_active = false AND is_featured = false, because reviews must stay pending until the admin approves them. Review photos get an anon storage INSERT policy limited to testimonials/customer-reviews/, otherwise the optional photo upload is rejected. Existing databases get all three from supabase/fix-customer-review-submission.sql.

## Watch out
Do not add .select() after the anon insert, because anon can only SELECT active reviews and returning the new inactive row fails. Error 42501 means a missing GRANT, not a missing RLS policy (that fails with "new row violates row-level security policy"). The admin review list does not render the customer photo; it only shows in the edit form, so "no photo in the list" is not a failed upload.
