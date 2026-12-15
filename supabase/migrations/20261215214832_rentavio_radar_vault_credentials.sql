create or replace function public.rentavio_radar_vault(p_user uuid,p_provider text,p_action text,p_key text default null)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare secret_name text; secret_id uuid; secret_value text;
begin
 if p_user is null or p_provider not in ('swanum','compsapi','resellpro') or p_action not in ('status','set','read','delete') then raise exception 'invalid request'; end if;
 secret_name := 'rentavio-radar:' || p_user::text || ':' || p_provider;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(secret_name,0));
 select id into secret_id from vault.secrets where name=secret_name;
 if p_action='set' then
   if p_key is null or length(p_key)<8 or length(p_key)>200 or p_key !~ '^[-A-Za-z0-9_.]+$' then raise exception 'invalid key'; end if;
   if secret_id is null then secret_id:=vault.create_secret(p_key,secret_name,'Rentavio radar provider credential');
   else perform vault.update_secret(secret_id,p_key,secret_name,'Rentavio radar provider credential'); end if;
 elsif p_action='delete' then
   delete from vault.secrets where id=secret_id; secret_id:=null;
 elsif p_action='read' and secret_id is not null then
   select decrypted_secret into secret_value from vault.decrypted_secrets where id=secret_id;
 end if;
 if p_action='read' then return jsonb_build_object('key',secret_value); end if;
 return jsonb_build_object('configured',secret_id is not null);
end $$;
revoke all on function public.rentavio_radar_vault(uuid,text,text,text) from public, anon, authenticated;
grant execute on function public.rentavio_radar_vault(uuid,text,text,text) to service_role;