import {describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import FotoCard from '../frontend/src/components/galeria/FotoCard.jsx';
const foto={id:'foto-1',titulo:'Experimento de matemática',descricao:'Registro da atividade em sala.',bimestre:1,url:'/uploads/foto.png'};
const renderCard=(props={})=>render(<FotoCard foto={foto} ocupado={false} onAmpliar={vi.fn()} onSalvar={vi.fn()} onSubstituir={vi.fn()} onExcluir={vi.fn()} {...props}/>);
describe('FotoCard',()=>{
it('exibe título, descrição e imagem',()=>{renderCard();expect(screen.getByText(foto.titulo)).toBeInTheDocument();expect(screen.getByText(foto.descricao)).toBeInTheDocument();expect(screen.getByRole('img',{name:foto.titulo})).toHaveAttribute('src',foto.url);});
it('abre edição e envia campos alterados',async()=>{const onSalvar=vi.fn().mockResolvedValue(true);renderCard({onSalvar});fireEvent.click(screen.getByRole('button',{name:'Editar'}));fireEvent.change(screen.getByLabelText('Título'),{target:{value:'Novo título'}});fireEvent.click(screen.getByRole('button',{name:'Salvar'}));await vi.waitFor(()=>expect(onSalvar).toHaveBeenCalledWith('foto-1',expect.objectContaining({titulo:'Novo título',bimestre:1})));});
it('confirma antes de excluir',()=>{const onExcluir=vi.fn();renderCard({onExcluir});fireEvent.click(screen.getByRole('button',{name:'Excluir'}));expect(screen.getByRole('alert')).toHaveTextContent('Excluir esta fotografia?');fireEvent.click(screen.getByRole('button',{name:'Sim, excluir'}));expect(onExcluir).toHaveBeenCalledWith('foto-1');});
it('aciona ampliar ao clicar na imagem',()=>{const onAmpliar=vi.fn();renderCard({onAmpliar});fireEvent.click(screen.getByRole('button',{name:'Ampliar: Experimento de matemática'}));expect(onAmpliar).toHaveBeenCalledOnce();});
});
