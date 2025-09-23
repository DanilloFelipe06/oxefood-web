import InputMask from 'comigo-tech-react-input-mask';
import axios from "axios";
import React, { use, useState } from "react";
import { Dropdown } from 'semantic-ui-react';
import { Button, Container, Divider, Form, Icon } from 'semantic-ui-react';
import MenuSistema from '../../MenuSistema';


export default function FormEntregador() {

    const ufs = [
        { key: 'AC', value: 'AC', text: 'AC' },
        { key: 'AL', value: 'AL', text: 'AL' },
        { key: 'AP', value: 'AP', text: 'AP' },
        { key: 'AM', value: 'AM', text: 'AM' },
        { key: 'BA', value: 'BA', text: 'BA' },
        { key: 'CE', value: 'CE', text: 'CE' },
        { key: 'DF', value: 'DF', text: 'DF' },
        { key: 'ES', value: 'ES', text: 'ES' },
        { key: 'GO', value: 'GO', text: 'GO' },
        { key: 'MA', value: 'MA', text: 'MA' },
        { key: 'MT', value: 'MT', text: 'MT' },
        { key: 'MS', value: 'MS', text: 'MS' },
        { key: 'MG', value: 'MG', text: 'MG' },
        { key: 'PA', value: 'PA', text: 'PA' },
        { key: 'PB', value: 'PB', text: 'PB' },
        { key: 'PR', value: 'PR', text: 'PR' },
        { key: 'PE', value: 'PE', text: 'PE' },
        { key: 'PI', value: 'PI', text: 'PI' },
        { key: 'RJ', value: 'RJ', text: 'RJ' },
        { key: 'RN', value: 'RN', text: 'RN' },
        { key: 'RS', value: 'RS', text: 'RS' },
        { key: 'RO', value: 'RO', text: 'RO' },
        { key: 'RR', value: 'RR', text: 'RR' },
        { key: 'SC', value: 'SC', text: 'SC' },
        { key: 'SP', value: 'SP', text: 'SP' },
        { key: 'SE', value: 'SE', text: 'SE' },
        { key: 'TO', value: 'TO', text: 'TO' },
    ];
    const [nome, setNome] = useState();
    const [cpf, setCpf] = useState();
    const [rg, setRg] = useState();
    const [dataNascimento, setDataNascimento] = useState();
    const [foneCelular, setFoneCelular] = useState();
    const [foneFixo, setFoneFixo] = useState();
    const [enderecoRua, setEnderecoRua] = useState();
    const [enderecoComplemento, setEnderecoComplemento] = useState();
    const [enderecoNumero, setEnderecoNumero] = useState();
    const [enderecoBairro, setEnderecoBairro] = useState();
    const [enderecoCidade, setEnderecoCidade] = useState();
    const [enderecoCep, setEnderecoCep] = useState();
    const [enderecoUF, setEnderecoUF] = useState();


    function salvar() {

        let entregadorRequest = {
            nome: nome,
            cpf: cpf,
            rg: rg,
            dataNascimento: dataNascimento,
            foneCelular: foneCelular,
            foneFixo: foneFixo,
            enderecoRua: enderecoRua,
            enderecoComplemento: enderecoComplemento,
            enderecoNumero: enderecoNumero,
            enderecoBairro: enderecoBairro,
            enderecoCidade: enderecoCidade,
            enderecoCep: enderecoCep,
            enderecoUF: enderecoUF
        }

        axios.post("http://localhost:8080/api/entregador", entregadorRequest)
            .then((response) => {
                console.log('Entregador cadastrado com sucesso.')
            })
            .catch((error) => {
                console.log('Erro ao incluir o um entregador.')
            })
    }


    return (

        

        <div>
                        <MenuSistema tela={'entregador'} />

            <div style={{ marginTop: '3%' }}>

                <Container textAlign='justified' >

                    <h2> <span style={{ color: 'darkgray' }}> Entregador &nbsp;<Icon name='angle double right' size="small" /> </span> Cadastro </h2>

                    <Divider />

                    <div style={{ marginTop: '4%' }}>

                        <Form>

                            <Form.Group widths='equal'>

                                <Form.Input
                                    required
                                    fluid
                                    label='Nome'
                                    maxLength="100"
                                    value={nome}
                                    onChange={e => setNome(e.target.value)}
                                />

                                <Form.Input
                                    required
                                    fluid
                                    label='CPF'>
                                    <InputMask
                                        required
                                        mask="999.999.999-99"
                                        value={cpf}
                                        onChange={e => setCpf(e.target.value)}
                                    />

                                </Form.Input>

                                <Form.Input
                                    required
                                    fluid
                                    label='RG'>
                                    <InputMask
                                        required
                                        mask="9999999"
                                        value={rg}
                                        onChange={e => setRg(e.target.value)}
                                    />

                                </Form.Input>

                            </Form.Group>

                            <Form.Group>

                                <Form.Input
                                    required
                                    fluid
                                    label='Fone Celular'
                                    width={6}>
                                    <InputMask
                                        mask="(99) 9999.9999"
                                        value={foneCelular}
                                        onChange={e => setFoneCelular(e.target.value)}
                                    />
                                </Form.Input>

                                <Form.Input
                                    required
                                    fluid
                                    label='Fone Fixo'
                                    width={6}>
                                    <InputMask
                                        mask="(99) 9999.9999"
                                        value={foneFixo}
                                        onChange={e => setFoneFixo(e.target.value)}
                                    />
                                </Form.Input>

                                <Form.Input
                                    required
                                    fluid
                                    label='Data Nascimento'
                                    width={6}
                                >
                                    <InputMask
                                        mask="99/99/9999"
                                        maskChar={null}
                                        placeholder="Ex: 20/03/1985"
                                        value={dataNascimento}
                                        onChange={e => setDataNascimento(e.target.value)}
                                    />
                                </Form.Input>

                            </Form.Group>
                            <Form.Group widths='equal'>

                                <Form.Input
                                    required
                                    fluid
                                    label='Rua'
                                    maxLength="100"
                                    value={enderecoRua}
                                    onChange={e => setEnderecoRua(e.target.value)}
                                />

                                <Form.Input
                                    required
                                    fluid
                                    label='Numero'
                                    maxLength="100"
                                    value={enderecoNumero}
                                    onChange={e => setEnderecoNumero(e.target.value)}
                                />

                                <Form.Input
                                    required
                                    fluid
                                    label='Complemento'
                                    maxLength="10"
                                    value={enderecoComplemento}
                                    onChange={e => setEnderecoComplemento(e.target.value)}
                                />
                                <Form.Input
                                    required
                                    fluid
                                    label='Bairro'
                                    maxLength="100"
                                    value={enderecoBairro}
                                    onChange={e => setEnderecoBairro(e.target.value)}
                                />
                                <Form.Input
                                    required
                                    fluid
                                    label='Cidade'
                                    maxLength="100"
                                    value={enderecoCidade}
                                    onChange={e => setEnderecoCidade(e.target.value)}
                                />
                                <Form.Input
                                    required
                                    fluid
                                    label='CEP'
                                >
                                    <InputMask
                                        mask="99999-999"
                                        maskChar={null}
                                        placeholder="Ex: 54210-400"
                                        value={enderecoCep}
                                        onChange={e => setEnderecoCep(e.target.value)}
                                    />
                                </Form.Input>
                                <Form.Dropdown
                                    required
                                    fluid
                                    search
                                    selection
                                    label="UF"
                                    placeholder="Selecione"
                                    options={ufs}
                                    value={enderecoUF}
                                    onChange={(e, { value }) => setEnderecoUF(value)}
                                />
                            </Form.Group>



                        </Form>

                        <div style={{ marginTop: '4%' }}>

                            <Button
                                type="button"
                                inverted
                                circular
                                icon
                                labelPosition='left'
                                color='orange'
                            >
                                <Icon name='reply' />
                                Voltar
                            </Button>

                            <Button
                                inverted
                                circular
                                icon
                                labelPosition='left'
                                color='blue'
                                floated='right'
                                onClick={() => salvar()}
                            >
                                <Icon name='save' />
                                Salvar
                            </Button>

                        </div>

                    </div>

                </Container>
            </div>
        </div>

    );

}
