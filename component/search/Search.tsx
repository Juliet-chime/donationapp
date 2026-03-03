import React, {useRef, useState} from 'react';
import {Pressable, TextInput} from 'react-native';
import {FontAwesomeIcon} from '@fortawesome/react-native-fontawesome';
import {faSearch} from '@fortawesome/free-solid-svg-icons';
import style from './style';
import { IconProp } from '@fortawesome/fontawesome-svg-core';

const Search = ({onSearch,placeholder='Search'}:{onSearch?:(e?:string)=>void;placeholder?:string}) => {
  const textInputRef = useRef<TextInput>(null);
  const [search, setSearch] = useState('');

  const handleFocus = () => {
    textInputRef.current?.focus();
  };

  const handleSearch = (searchValue:string) => {
    setSearch(searchValue);
   onSearch?.(searchValue);
  };
  return (
    <Pressable style={style.searchInputContainer} onPress={handleFocus}>
      <FontAwesomeIcon
        icon={faSearch as IconProp}
        color={'#25C0FF'}
        size={22}
      />
      <TextInput
        ref={textInputRef}
        style={style.searchInput}
        value={search}
        onChangeText={value => handleSearch(value)}
        placeholder={placeholder}
      />
    </Pressable>
  );
};

export default Search;