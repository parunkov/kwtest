import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import TabButton from './components/TabButton';
import AmountInput from './components/AmountInput';
import TextInputField from './components/TextInputField';

function App() {
  const [selectedTab, setSelectedTab] = useState('banks');
  const [sendAmount, setSendAmount] = useState('1 300.00000');
  const [receiveAmount, setReceiveAmount] = useState('1 200.00');
  const [requisiteType, setRequisiteType] = useState('card');
  const [saveRequisites, setSaveRequisites] = useState(true);
  const [cardNumber, setCardNumber] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [address, setAddress] = useState('');

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        padding: {
          xs: '12px',
          sm: '16px',
        },
      }}
    >
      <Container
        maxWidth="md"
        disableGutters
        sx={{
          maxWidth: {
            xs: '100%',
            md: '448px',
          },
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <Typography variant="h1" sx={{ mb: 2.5 }}>
          Способ вывода
        </Typography>

        {/* Tabs */}
        <Box sx={{ display: 'flex', gap: 1, mb: 2.5 }}>
          <TabButton
            label="Банки"
            selected={selectedTab === 'banks'}
            onClick={() => setSelectedTab('banks')}
          />
          <TabButton
            label="Наличные"
            selected={selectedTab === 'cash'}
            onClick={() => setSelectedTab('cash')}
          />
          <TabButton
            label="Курьер"
            selected={selectedTab === 'courier'}
            onClick={() => setSelectedTab('courier')}
          />
        </Box>

        {/* Amounts Section */}
        <Typography variant="h2" sx={{ mb: 1.5 }}>
          Объемы
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, mb: 2.5 }}>
          <AmountInput
            label="Отдаете (пот 1000)"
            currency="Ethereum, ETH"
            value={sendAmount}
            onChange={setSendAmount}
            focused={true}
          />
          <AmountInput
            label="Получаете (пот 1000)"
            currency="Рубль, RUR"
            value={receiveAmount}
            onChange={setReceiveAmount}
          />
        </Box>

        {/* Requisites Section */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1.5,
          }}
        >
          <Typography variant="h2">Реквизиты</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '13px',
              }}
            >
              Сохранить реквизиты
            </Typography>
            <Checkbox
              checked={saveRequisites}
              onChange={(e) => setSaveRequisites(e.target.checked)}
              sx={{
                color: '#C7C7CC',
                padding: '4px',
                '&.Mui-checked': {
                  color: '#FFD60A',
                },
              }}
            />
          </Box>
        </Box>

        {/* Radio Group */}
        <RadioGroup
          value={requisiteType}
          onChange={(e) => setRequisiteType(e.target.value)}
          sx={{ mb: 1.5 }}
        >
          <Box sx={{ display: 'flex', gap: 4, mb: 1.5 }}>
            <FormControlLabel
              value="card"
              control={<Radio />}
              label="Номер карты"
              sx={{
                margin: 0,
                '& .MuiFormControlLabel-label': {
                  fontSize: '15px',
                  fontWeight: 400,
                  lineHeight: '18px',
                },
              }}
            />
            <FormControlLabel
              value="contract"
              control={<Radio />}
              label="Номер договора"
              sx={{
                margin: 0,
                '& .MuiFormControlLabel-label': {
                  fontSize: '15px',
                  fontWeight: 400,
                  lineHeight: '18px',
                },
              }}
            />
          </Box>
        </RadioGroup>

        {/* Input Fields */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <TextInputField
            placeholder="Номер карты"
            value={cardNumber}
            onChange={setCardNumber}
          />
          <TextInputField
            placeholder="ФИО владельца"
            value={ownerName}
            onChange={setOwnerName}
          />
          <TextInputField
            placeholder="Адрес"
            value={address}
            onChange={setAddress}
          />
        </Box>
      </Container>
    </Box>
  );
}

export default App;
