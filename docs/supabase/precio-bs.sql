-- Precios en bolívares con la tasa BCV del día (Venezuela)
-- 1) El dueño decide si su web muestra los precios también en bolívares.
alter table public.negocios add column if not exists precio_bs boolean not null default false;

-- 2) La web pública solo puede leer la tasa del día (valor y fecha), y solo
--    de negocios activos en dólares que tengan la opción activada.
create or replace function public.tasa_publica(p_slug text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object('usd', t.usd, 'fecha', t.fecha)
  from public.negocios n
  cross join lateral (select usd, fecha from public.tasas_bcv where usd > 0 order by fecha desc limit 1) t
  where n.slug = p_slug and n.activo and n.precio_bs and coalesce(n.moneda, 'USD') = 'USD'
$$;
revoke all on function public.tasa_publica(text) from public;
grant execute on function public.tasa_publica(text) to anon, authenticated;

-- 3) Interruptor del panel (solo miembros del negocio).
create or replace function public.guardar_precio_bs(p_negocio uuid, p_activo boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.es_miembro(p_negocio) then raise exception 'Sin permiso' using errcode = '42501'; end if;
  update public.negocios set precio_bs = coalesce(p_activo, false) where id = p_negocio;
end $$;
revoke all on function public.guardar_precio_bs(uuid, boolean) from public;
grant execute on function public.guardar_precio_bs(uuid, boolean) to authenticated;

-- 4) La demo de Casa Araguaney lo muestra activado.
update public.negocios set precio_bs = true where slug = 'demo';
