import {afterEach,describe,it,expect,vi} from 'vitest';
import {listarFotos,enviarFoto,atualizarFoto,excluirFoto} from '../frontend/src/services/api.js';
afterEach(()=>vi.unstubAllGlobals());
describe('serviço de API',()=>{
it('lista fotos com matéria codificada',async()=>{const f=vi.fn().mockResolvedValue({ok:true,json:async()=>[]});vi.stubGlobal('fetch',f);await expect(listarFotos('ciências humanas')).resolves.toEqual([]);expect(f).toHaveBeenCalledWith('/api/galeria?materia=ci%C3%AAncias%20humanas',expect.any(Object));});
it('envia foto por POST em JSON',async()=>{const foto={materia:'matematica',bimestre:1,imagem:'data:image/png;base64,abc'};const f=vi.fn().mockResolvedValue({ok:true,json:async()=>({id:'1'})});vi.stubGlobal('fetch',f);await expect(enviarFoto(foto)).resolves.toEqual({id:'1'});expect(f).toHaveBeenCalledWith('/api/galeria',expect.objectContaining({method:'POST',body:JSON.stringify(foto)}));});
it('usa PUT para atualizar e DELETE para excluir',async()=>{const f=vi.fn().mockResolvedValueOnce({ok:true,json:async()=>({id:'abc'})}).mockResolvedValueOnce({ok:true,json:async()=>({ok:true})});vi.stubGlobal('fetch',f);await atualizarFoto('abc',{titulo:'Atualizado'});await excluirFoto('abc');expect(f.mock.calls[0][0]).toBe('/api/galeria/abc');expect(f.mock.calls[0][1].method).toBe('PUT');expect(f.mock.calls[1][1].method).toBe('DELETE');});
it('converte erro HTTP na mensagem retornada pela API',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false,status:400,json:async()=>({erro:'Matéria inválida.'})}));await expect(listarFotos('x')).rejects.toThrow('Matéria inválida.');});
it('informa falha de conexão',async()=>{vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new Error('offline')));await expect(listarFotos('matematica')).rejects.toThrow('Não foi possível falar com o servidor.');});
});
